import type { ReactNode } from "react";

import { PROFILE_LOOK } from "./strings";

/**
 * One block of the phone Security page (permission profileV2): a dark rounded panel with a coloured
 * tile, the heading and a quiet line under it, the same greys as the side menu, in place of the
 * site's generic card with its pale buttons.
 */
export function SecuritySection({
  icon,
  tint,
  title,
  subtitle,
  badge,
  children,
}: {
  icon: ReactNode;
  tint: { fill: string; ink: string };
  title: string;
  subtitle: string;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className="rounded-[24px] p-5 shadow-[inset_0_0_0_1px_var(--lu-card-edge,transparent)] md:rounded-[28px] md:p-8"
      style={{ background: PROFILE_LOOK.card, color: PROFILE_LOOK.ink }}
    >
      <div className="mb-5 flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-2xl [&_svg]:size-[21px]"
          style={{ background: tint.fill, color: tint.ink }}
        >
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-left text-[18px] font-bold" dir="auto">
              {title}
            </h2>
            {badge}
          </div>
          <p
            className="mt-0.5 text-left text-[14px] leading-snug"
            style={{ color: PROFILE_LOOK.mute }}
            dir="auto"
          >
            {subtitle}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

/** The phone look's full-width buttons: solid blue for the main action, a quiet grey for the rest. */
export const phoneButton = {
  primary:
    "h-12 w-full rounded-2xl bg-[#4f8ef7] text-[16px] font-bold text-white transition-opacity active:opacity-85 disabled:opacity-50",
  quiet:
    "h-12 w-full rounded-2xl bg-[color:var(--lu-field,#2a2a2d)] text-[16px] font-semibold text-[color:var(--lu-ink,#fff)] transition-opacity active:opacity-85 disabled:opacity-50",
  danger:
    "h-12 w-full rounded-2xl bg-[color:var(--lu-danger-fill,#3a2326)] text-[16px] font-semibold text-[color:var(--lu-danger-ink,#ff7b7b)] transition-opacity active:opacity-85 disabled:opacity-50",
} as const;

/** The phone look's text fields. */
export const phoneField =
  "h-12 rounded-2xl border-transparent bg-[color:var(--lu-field,#2a2a2d)] ps-4 pe-11 text-[16px] text-[color:var(--lu-ink,#fff)] placeholder:text-[color:var(--lu-placeholder,#77777b)] focus-visible:border-[#4f8ef7] focus-visible:ring-0";
