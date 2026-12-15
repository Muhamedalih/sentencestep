"use client";

import { useState } from "react";

import { useInstallWindow } from "@/lib/install-app/install-window";
import type { InstallPlatform } from "@/lib/install-app/platform";
import { cn } from "@/lib/utils";

import { InstallInvite } from "./install-invite";

const CHOICES: { id: InstallPlatform; label: string }[] = [
  { id: "android", label: "أندرويد كروم" },
  { id: "android-other", label: "أندرويد (متصفح آخر)" },
  { id: "ios-safari", label: "آيفون سفاري" },
  { id: "ios-chrome", label: "آيفون كروم" },
  { id: "desktop-chrome", label: "لابتوب كروم / إيدج" },
  { id: "mac-safari", label: "ماك سفاري" },
];

/**
 * Admins only (Settings): opens the install invite on demand for any platform, to try it without
 * finishing a lesson. Remembers and counts nothing. «Android Chrome» opens Chrome's real install
 * window only when this browser offered one; otherwise it shows the ⋮ steps.
 */
export function InstallAppTry() {
  const [platform, setPlatform] = useState<InstallPlatform>("ios-safari");
  const [run, setRun] = useState(0);
  const hasWindow = useInstallWindow();

  return (
    <div className="border-border/60 bg-card rounded-2xl border p-5" dir="rtl">
      <div className="text-[17px] font-semibold">تجربة «مكانك على الشاشة»</div>
      <p className="text-muted-foreground mt-1 text-sm">
        للأدمن فقط. بطاقة تثبيت التطبيق كما تظهر بنهاية الدرس على الهاتف، بدون ما تُحسب أو تُحفظ.
        {platform === "android" &&
          !hasWindow &&
          " (هذا المتصفح ما قدّم نافذة كروم الآن، فتظهر خطوات القائمة ⋮.)"}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {CHOICES.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => {
              setPlatform(choice.id);
              setRun(0);
            }}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm",
              platform === choice.id
                ? "border-transparent bg-[#e05fc4] text-white"
                : "border-border/70",
            )}
          >
            {choice.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="mt-4 h-11 w-full rounded-xl text-[15px] font-bold text-white"
        style={{ background: "linear-gradient(90deg,#7c5cff,#e05fc4,#ff8fa3)" }}
      >
        {run > 0 ? "أعد التجربة" : "جرّب البطاقة"}
      </button>
      {run > 0 && (
        <div className="mx-auto mt-4 max-w-[360px] rounded-3xl bg-black p-4" dir="ltr">
          <InstallInvite
            key={`${platform}-${run}`}
            platform={platform === "android" && !hasWindow ? "android-other" : platform}
            preview
            onClosed={() => setRun(0)}
          />
        </div>
      )}
    </div>
  );
}
