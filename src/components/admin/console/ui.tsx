import type { ReactNode } from "react";
import Link from "next/link";

import { LinkFinisher } from "@/components/admin/link-finisher";
import { cn } from "@/lib/utils";

/**
 * The few pieces every main page of the admin console is made of, in the measures of the approved
 * mock-up (reports/admin-new-2026-12-24.html). A page's root carries `adm`: Arabic lines keep their own
 * direction but sit on the left, because the site's frame is left-to-right in every language.
 */
export const INPUT =
  "border-border bg-background h-[46px] w-full min-w-0 rounded-[11px] border px-3.5 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50";
export const BTN =
  "bg-primary text-primary-foreground inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-[11px] px-5 font-bold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";
const B2 =
  "inline-flex min-h-11 items-center justify-center rounded-[10px] border px-3.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 lg:min-h-[38px]";
export const BTN2 = cn(B2, "border-border hover:bg-muted");
export const BTN2_FILL = cn(B2, "border-foreground bg-foreground text-background hover:opacity-90");
export const BTN2_RED = cn(BTN2, "text-danger");
export const LINK = "text-primary inline-flex min-h-7 items-center text-[13px] font-semibold";
export const MUTED = "text-muted-foreground text-[13px]";

export function chipClass(on: boolean): string {
  return cn(
    "inline-flex min-h-11 items-center justify-center rounded-full border px-3.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-[38px]",
    on ? "border-foreground bg-muted text-foreground" : "border-border text-muted-foreground",
  );
}

export function Page({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="adm">
      {/* The phone's top bar already says where you are. */}
      {title && <h1 className="mb-3.5 hidden text-2xl font-bold lg:block">{title}</h1>}
      <div className="grid gap-3 *:min-w-0 lg:gap-3.5">{children}</div>
    </div>
  );
}

export function Panel({
  children,
  className,
  wait,
}: {
  children: ReactNode;
  className?: string;
  /** Something in it waits for the owner. */
  wait?: boolean;
}) {
  return (
    <section
      className={cn(
        "bg-card min-w-0 rounded-2xl border px-4 py-[15px] lg:px-5 lg:py-[18px]",
        wait ? "border-danger/45" : "border-border",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function PanelHead({ title, link }: { title: string; link?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2.5">
      <h2 className="text-base font-bold">{title}</h2>
      {link}
    </div>
  );
}

/** Two cards side by side on a laptop, one under the other on a phone. */
export function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-3 *:min-w-0 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-3.5">
      {children}
    </div>
  );
}

export function Tag({ tone, children }: { tone?: "ok" | "red"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "rt rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        tone === "red" ? "bg-danger/15 text-danger" : "bg-muted",
        tone === "ok" && "text-success",
      )}
    >
      {children}
    </span>
  );
}

export interface TabItem {
  href: string;
  label: string;
  active: boolean;
  count?: number | null;
}

/** The tabs of a section. On a phone the row scrolls sideways inside itself when it does not fit. */
export function Tabs({ label, items }: { label: string; items: readonly TabItem[] }) {
  return (
    <nav
      aria-label={label}
      className="border-border flex [scrollbar-width:none] gap-1 overflow-x-auto border-b max-lg:justify-between"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "flex min-h-[50px] shrink-0 items-center justify-center gap-1.5 border-b-2 px-1 text-[13px] font-semibold whitespace-nowrap max-lg:flex-col max-lg:gap-0.5 lg:min-h-11 lg:px-3.5 lg:text-[15px]",
            item.active
              ? "border-foreground text-foreground"
              : "text-muted-foreground border-transparent",
          )}
        >
          <span>{item.label}</span>
          {item.count ? (
            <span className="bg-muted text-foreground rounded-full px-2 text-[11px] font-bold tabular-nums lg:text-xs">
              {item.count.toLocaleString("en-US")}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}

/** A filter that only changes the query string (see LinkFinisher). */
export function ChipLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link href={href} aria-current={active ? "true" : undefined} className={chipClass(active)}>
      <span>{children}</span>
      <LinkFinisher />
    </Link>
  );
}

export interface Figure {
  label: string;
  /** null: it could not be read, which is not the same as 0. */
  value: number | string | null;
}

export function Figures({ items }: { items: readonly Figure[] }) {
  return (
    <Panel className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label}>
          <span className="text-xl font-bold tabular-nums">
            {typeof item.value === "number"
              ? item.value.toLocaleString("en-US")
              : (item.value ?? "—")}
          </span>
          <p className={MUTED}>{item.label}</p>
        </div>
      ))}
    </Panel>
  );
}

/** One line of a list; a border above every line but the first. */
export const ROW =
  "border-border flex min-h-[52px] w-full items-center gap-3 border-t py-[11px] first:border-t-0";
export const ROW_NAME = "truncate font-semibold";

/** Something used now and then, folded under its name. */
export function Fold({
  title,
  children,
  open,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="bg-card border-border rounded-2xl border">
      <summary className="cursor-pointer px-5 py-3.5 font-bold">{title}</summary>
      <div className="grid gap-4 px-4 pb-4 *:min-w-0 lg:px-5">{children}</div>
    </details>
  );
}

export function Alert({ children }: { children: ReactNode }) {
  return <p className="bg-danger/10 text-danger rounded-xl px-4 py-3 text-sm">{children}</p>;
}

/** A wide table that scrolls inside its own box. */
export function DataTable({
  head,
  rows,
  empty,
}: {
  head: readonly string[];
  rows: readonly { key: string; cells: readonly ReactNode[] }[];
  empty: string;
}) {
  if (rows.length === 0) return <p className={MUTED}>{empty}</p>;
  return (
    <div className="border-border overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50 text-muted-foreground text-xs">
          <tr>
            {head.map((cell, index) => (
              <th key={index} className="px-3 py-2 font-semibold whitespace-nowrap">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-border border-t align-top">
              {row.cells.map((cell, index) => (
                <td key={index} className="px-3 py-2 tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
