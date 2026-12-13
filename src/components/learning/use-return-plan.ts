"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { trackPushAskAction } from "@/lib/push/ask-actions";
import { isPushSupported } from "@/lib/push/client";
import {
  pushPermissionState,
  subscribeAndSave,
  type PushPermissionState,
} from "@/lib/push/subscribe-and-save";
import { returnChoices } from "@/lib/return-loop/choices";
import type { ReturnChoices } from "@/lib/return-loop/choices";
import { setReturnReminderAction } from "@/lib/return-loop/actions";
import { trackReturnLoopAction } from "@/lib/return-loop/track-actions";
import { reminderTimeFor } from "@/lib/session-end/reminder";

/** Where the card is shown: the end of the first lesson, the page after a guest signs up, or the end of a session. */
export type ReturnDoor = "opener" | "welcome" | "session";

export type ReturnChannel = "push" | "email" | "none";

/** What a time press ended in. `fallback_email`: notifications were not allowed, so the email was chosen instead. */
export type ReturnStatus =
  "idle" | "saving" | "push" | "email" | "fallback_email" | "none" | "error" | "blocked";

/** What the card needs from the server (one request per card, see fetchReturnHookAction and fetchSessionEndAction). */
export interface ReturnPlanData {
  canEmail: boolean;
  vapidPublicKey: string | null;
  /** Tomorrow's lesson, named in the message and opened by it; null when none is known. */
  next: { id: string; mode: string; title: string } | null;
}

export interface ReturnPlan {
  choices: ReturnChoices;
  /** How a reminder would reach this learner if they pressed a time now. */
  channel: ReturnChannel;
  status: ReturnStatus;
  selectedHour: number | null;
  choose: (hour: number) => void;
  decline: () => void;
  /**
   * The notification ask on this card: "slide" when the browser has not been asked yet (the bell is
   * slid to set the reminder), "blocked" when it blocks this site, null otherwise (already allowed,
   * or no notifications here).
   */
  ask: "slide" | "blocked" | null;
  /** The slide was on screen: counted once for Admin > Notifications. */
  askShown: () => void;
}

function pickChannel(data: ReturnPlanData): ReturnChannel {
  if (
    data.vapidPublicKey &&
    isPushSupported() &&
    typeof Notification !== "undefined" &&
    Notification.permission !== "denied"
  ) {
    return "push";
  }
  return data.canEmail ? "email" : "none";
}

/**
 * The state of the return loop's card for one learner: the two times offered (computed once, in the
 * learner's own clock), how a reminder would reach them, and what pressing a time does. Pressing a
 * time is the only thing that sends or stores anything: it asks the browser for notifications (only
 * then), saves the choice on the server, and falls back to the learner's email when notifications are
 * refused. Returns null until the server's answer (`data`) is in, so the card never renders on the
 * server and never shows a time computed there.
 */
export function useReturnPlan(door: ReturnDoor, data: ReturnPlanData | null): ReturnPlan | null {
  const [choices] = useState(() => returnChoices(new Date()));
  const [status, setStatus] = useState<ReturnStatus>("idle");
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const busy = useRef(false);
  const shown = useRef(false);

  const channel = useMemo<ReturnChannel>(() => (data ? pickChannel(data) : "none"), [data]);
  // The browser's answer as it stood when the card came: fixed, so the card keeps its shape after it.
  const [permission, setPermission] = useState<PushPermissionState | null>(null);
  useEffect(() => {
    if (data && permission === null) setPermission(pushPermissionState());
  }, [data, permission]);
  const ask: ReturnPlan["ask"] =
    !data?.vapidPublicKey || permission === null
      ? null
      : channel === "push" && permission === "default"
        ? "slide"
        : permission === "denied"
          ? "blocked"
          : null;
  const askCounted = useRef(false);
  const askShown = useCallback(() => {
    if (askCounted.current) return;
    askCounted.current = true;
    void trackPushAskAction(door, "shown").catch(() => {});
  }, [door]);

  useEffect(() => {
    if (!data || channel === "none" || shown.current) return;
    shown.current = true;
    void trackReturnLoopAction(door, "shown").catch(() => {});
  }, [data, channel, door]);

  const finish = useCallback(
    (outcome: ReturnStatus) => {
      setStatus(outcome);
      const step =
        outcome === "push" || outcome === "email" || outcome === "fallback_email"
          ? outcome
          : outcome === "none"
            ? "none"
            : "error";
      void trackReturnLoopAction(door, step).catch(() => {});
    },
    [door],
  );

  const choose = useCallback(
    (hour: number) => {
      if (!data || busy.current) return;
      busy.current = true;
      setSelectedHour(hour);
      setStatus("saving");
      const remindAt = reminderTimeFor(hour).toISOString();
      const lesson = data.next ? { mode: data.next.mode, id: data.next.id } : null;

      const byEmail = async (fallback: boolean): Promise<ReturnStatus> => {
        if (!data.canEmail) return "blocked";
        const result = await setReturnReminderAction({ remindAt, channel: "email", lesson });
        return result.ok ? (fallback ? "fallback_email" : "email") : "error";
      };

      void (async () => {
        try {
          if (channel === "push" && data.vapidPublicKey) {
            const pushed = await subscribeAndSave(data.vapidPublicKey);
            if (permission === "default") {
              const answer = pushed === "ok" ? "granted" : pushed === "denied" ? "denied" : "error";
              void trackPushAskAction(door, answer).catch(() => {});
            }
            if (pushed === "ok") {
              const result = await setReturnReminderAction({ remindAt, channel: "push", lesson });
              finish(result.ok ? "push" : await byEmail(true));
            } else {
              finish(await byEmail(true));
            }
          } else {
            finish(await byEmail(false));
          }
        } catch {
          finish("error");
        } finally {
          busy.current = false;
        }
      })();
    },
    [channel, data, door, finish, permission],
  );

  const decline = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    if (askCounted.current) void trackPushAskAction(door, "later").catch(() => {});
    setSelectedHour(null);
    setStatus("saving");
    void (async () => {
      try {
        const result = await setReturnReminderAction({
          remindAt: null,
          channel: channel === "push" ? "push" : "email",
        });
        finish(result.ok ? "none" : "error");
      } catch {
        finish("error");
      } finally {
        busy.current = false;
      }
    })();
  }, [channel, door, finish]);

  if (!data) return null;
  return { choices, channel, status, selectedHour, choose, decline, ask, askShown };
}
