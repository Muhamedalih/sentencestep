import { MAX_ANSWERS_PER_ORDER, isStopReason } from "./stop-reasons";
import type { StopReason } from "./stop-reasons";

const MAX_REFERENCE_LENGTH = 255;

export interface StopAnswer {
  orderId: string;
  userId: string;
  reason: StopReason;
  via: "page" | "email";
}

export interface StopReasonDeps {
  getUser(): Promise<{ id: string } | null>;
  /** The Binance Pay order with this reference, or null; scoped to `userId` when one is given. */
  findOrder(
    reference: string,
    userId: string | null,
  ): Promise<{ id: string; userId: string } | null>;
  /** Whether this token was signed for this reference (the links of the reminder email). */
  verifyToken(reference: string, token: string): boolean;
  countAnswers(orderId: string): Promise<number>;
  saveAnswer(answer: StopAnswer): Promise<void>;
}

export type StopReasonStatus = 204 | 400 | 401 | 404 | 429 | 503;

/**
 * One answer to "what stopped you?". From the order page the learner is whoever the session cookie says
 * and the order must be theirs; from the email the link's own signature names the order, so a signed-out
 * learner can answer too. It never touches the order, and a failure never reaches the learner.
 */
export async function handleStopReason(
  deps: StopReasonDeps,
  rawBody: unknown,
): Promise<StopReasonStatus> {
  const body =
    typeof rawBody === "object" && rawBody !== null ? (rawBody as Record<string, unknown>) : {};
  const { reference, reason, token } = body;
  if (typeof reference !== "string" || reference === "" || reference.length > MAX_REFERENCE_LENGTH)
    return 400;
  if (!isStopReason(reason)) return 400;

  try {
    let userId: string | null = null;
    const byEmail = token !== undefined;
    if (byEmail) {
      if (typeof token !== "string" || !deps.verifyToken(reference, token)) return 401;
    } else {
      userId = (await deps.getUser())?.id ?? null;
      if (!userId) return 401;
    }
    const order = await deps.findOrder(reference, userId);
    if (!order) return 404;
    if ((await deps.countAnswers(order.id)) >= MAX_ANSWERS_PER_ORDER) return 429;
    await deps.saveAnswer({
      orderId: order.id,
      userId: order.userId,
      reason,
      via: byEmail ? "email" : "page",
    });
    return 204;
  } catch (error) {
    console.error("[binance] could not save why a learner stopped", error);
    return 503;
  }
}
