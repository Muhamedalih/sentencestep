"use client";

import { useMemo, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, Reorder, useDragControls, useReducedMotion } from "framer-motion";
import { Check, GripVertical, X } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { microStrings } from "@/lib/motion/micro-strings";
import { dealEventLines, pickEventLines, type EventLine } from "@/lib/passages/event-lines";
import type { Passage } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

const GROW = { type: "spring", stiffness: 380, damping: 38 } as const;

/**
 * «Put the events in order» (permission microMotion, 11 drag and drop): an optional card at the end of
 * a series episode. Closed, it is one line and a «Try it» button; open, it grows to four of the
 * episode's lines in a jumbled order, each dragged by its handle while the others move aside to show
 * where it will land. «Check» colours each line right or wrong. Nothing is saved or sent: it is
 * built from the episode already on the page.
 */
export function EventOrder({ passage }: { passage: Pick<Passage, "sections"> }) {
  const { locale } = useLocale();
  const s = microStrings(locale);
  const reduced = useReducedMotion();
  const textDir = locale === "ar" ? "rtl" : "ltr";
  const lines = useMemo(() => pickEventLines(passage), [passage]);
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState<EventLine[]>(() => (lines ? dealEventLines(lines) : []));
  const [checked, setChecked] = useState(false);

  if (!lines) return null;
  const allRight = order.every((line, index) => line.rank === index);

  return (
    <motion.section
      layout={!reduced}
      transition={GROW}
      aria-label={s.orderTitle}
      className="border-border rounded-2xl border px-5 py-4"
    >
      <motion.div
        layout={reduced ? false : "position"}
        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
        dir={textDir}
      >
        <div className="min-w-0">
          <p className="text-lg font-semibold">{s.orderTitle}</p>
          <p className="text-muted-foreground text-sm">{open ? s.orderHow : s.orderHint}</p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="bg-foreground text-background min-h-11 rounded-xl px-5 text-base font-semibold"
          >
            {s.orderOpen}
          </button>
        )}
      </motion.div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="lines"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { ...GROW, delay: 0.08 } }}
            className="mt-4"
          >
            <Reorder.Group
              axis="y"
              values={order}
              onReorder={(next) => {
                setOrder(next);
                setChecked(false);
              }}
              className="flex flex-col gap-2"
              dir="ltr"
            >
              {order.map((line, index) => (
                <EventRow
                  key={line.id}
                  line={line}
                  state={checked ? (line.rank === index ? "right" : "wrong") : "idle"}
                  handleLabel={s.dragHandle}
                  onMove={(delta) => {
                    const to = index + delta;
                    if (to < 0 || to >= order.length) return;
                    const next = [...order];
                    next.splice(to, 0, ...next.splice(index, 1));
                    setOrder(next);
                    setChecked(false);
                  }}
                />
              ))}
            </Reorder.Group>
            <div className="mt-4 flex flex-wrap items-center gap-3" dir={textDir}>
              {checked ? (
                <>
                  <p
                    role="status"
                    className={cn(
                      "text-base font-medium",
                      allRight ? "text-success" : "text-danger",
                    )}
                  >
                    {allRight ? s.right : s.wrong}
                  </p>
                  {!allRight && (
                    <button
                      type="button"
                      onClick={() => setChecked(false)}
                      className="border-border min-h-11 rounded-xl border px-4 text-sm font-semibold"
                    >
                      {s.again}
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setChecked(true)}
                  className="bg-foreground text-background min-h-11 rounded-xl px-5 text-base font-semibold"
                >
                  {s.check}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function EventRow({
  line,
  state,
  handleLabel,
  onMove,
}: {
  line: EventLine;
  state: "idle" | "right" | "wrong";
  handleLabel: string;
  /** The keyboard way: the arrow keys on the handle move the line up or down one place. */
  onMove: (delta: -1 | 1) => void;
}) {
  const controls = useDragControls();
  // Only the handle starts a drag, so a finger scrolling the page over a line never moves it.
  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    controls.start(event);
  };
  return (
    <Reorder.Item
      value={line}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.02, boxShadow: "0 10px 28px rgba(0,0,0,0.35)", zIndex: 2 }}
      transition={{ type: "spring", stiffness: 500, damping: 40 }}
      className={cn(
        "bg-card relative flex items-center gap-2 rounded-xl border py-2 ps-1 pe-3",
        state === "idle" && "border-border",
        state === "right" && "border-success bg-success/10",
        state === "wrong" && "border-danger bg-danger/10",
      )}
    >
      <button
        type="button"
        onPointerDown={grab}
        onKeyDown={(event) => {
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            onMove(event.key === "ArrowUp" ? -1 : 1);
          }
        }}
        aria-label={handleLabel}
        className="text-muted-foreground grid size-11 shrink-0 cursor-grab touch-none place-items-center rounded-lg active:cursor-grabbing"
      >
        <GripVertical className="size-5" aria-hidden="true" />
      </button>
      <span lang="en" className="min-w-0 flex-1 text-base leading-snug">
        {line.en}
      </span>
      {state === "right" && <Check className="text-success size-5 shrink-0" aria-hidden="true" />}
      {state === "wrong" && <X className="text-danger size-5 shrink-0" aria-hidden="true" />}
    </Reorder.Item>
  );
}
