"use client";

import { useState } from "react";
import Link from "next/link";
import { Gift, LogOut, Send, SunMoon } from "lucide-react";

import { BTN2, INPUT, Panel } from "@/components/admin/console/ui";
import { useTheme } from "@/hooks/use-theme";
import { toolMatches, toolsFor } from "@/lib/admin/console-nav";
import { signOut } from "@/lib/supabase/auth-actions";

/** The sections the phone's bar has no room for. */
const PHONE_SECTIONS = [
  { href: "/admin/premium", label: "البريميوم", Icon: Gift },
  { href: "/admin/messages", label: "الرسائل المرسلة", Icon: Send },
];

/** Every page used now and then, found by its Arabic or its English name. */
export function ToolsList({ fullAdmin }: { fullAdmin: boolean }) {
  const [typed, setTyped] = useState("");
  const { toggle } = useTheme();
  const groups = toolsFor(fullAdmin)
    .map((group) => ({ ...group, tools: group.tools.filter((tool) => toolMatches(tool, typed)) }))
    .filter((group) => group.tools.length > 0);

  return (
    <>
      {fullAdmin &&
        PHONE_SECTIONS.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className="bg-card border-border flex min-h-[54px] items-center gap-2.5 rounded-2xl border px-4 font-bold lg:hidden"
          >
            <Icon aria-hidden="true" className="size-5" />
            <span>{label}</span>
          </Link>
        ))}
      <input
        type="search"
        value={typed}
        onChange={(event) => setTyped(event.target.value)}
        aria-label="ابحث عن صفحة"
        placeholder="ابحث عن صفحة"
        className={INPUT}
      />
      {groups.length === 0 && (
        <p className="text-muted-foreground text-sm">لا توجد صفحة بهذا الاسم.</p>
      )}
      {groups.map((group) => (
        <Panel key={group.title}>
          <h2 className="mb-2 text-base font-bold">{group.title}</h2>
          <div className="grid grid-cols-2 gap-x-[22px] lg:grid-cols-4">
            {group.tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="border-border hover:text-primary flex min-h-[50px] flex-col justify-center border-t py-[7px]"
              >
                <span className="text-sm font-semibold">{tool.label}</span>
                <small className="text-muted-foreground text-xs">{tool.english}</small>
              </Link>
            ))}
          </div>
        </Panel>
      ))}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={toggle} className={`${BTN2} gap-2 lg:hidden`}>
          <SunMoon aria-hidden="true" className="size-4" />
          <span>فاتح / داكن</span>
        </button>
        <Link href="/learn" className={`${BTN2} gap-2 lg:hidden`}>
          <LogOut aria-hidden="true" className="size-4" />
          <span>الخروج من الأدمن</span>
        </Link>
        <form action={signOut}>
          <button type="submit" className={BTN2}>
            <span>تسجيل الخروج من الحساب</span>
          </button>
        </form>
      </div>
    </>
  );
}
