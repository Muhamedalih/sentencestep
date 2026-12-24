"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { BTN2_RED, INPUT, MUTED, Panel, PanelHead } from "@/components/admin/console/ui";
import { answerAr } from "@/lib/admin/arabic";
import { cancelPremiumByEmail } from "@/lib/admin/premium-grant-actions";

/** Ends an account's Premium at once (cancelPremiumByEmail: admin-only, audit-logged). */
export function CancelPanel() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    if (!window.confirm(`إلغاء بريميوم ${email.trim()} الآن؟`)) return;
    startTransition(async () => {
      const result = await cancelPremiumByEmail(email);
      if (result.error) {
        setMessage({ text: answerAr(result.error), isError: true });
        return;
      }
      setMessage({ text: answerAr(result.success ?? "Saved."), isError: false });
      setEmail("");
      router.refresh();
    });
  }

  return (
    <Panel>
      <PanelHead title="إلغاء بريميوم" />
      <form onSubmit={submit} className="grid gap-3.5 *:min-w-0">
        <input
          type="email"
          inputMode="email"
          autoComplete="off"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-label="إيميل الحساب المراد إلغاؤه"
          placeholder="name@example.com"
          className={INPUT}
        />
        <p className={MUTED}>ينتهي البريميوم فورًا، ويطلب منك التأكيد أولًا.</p>
        <div>
          <button type="submit" disabled={pending} className={BTN2_RED}>
            <span>{pending ? "جارٍ الإلغاء…" : "إلغاء البريميوم"}</span>
          </button>
        </div>
        {message && (
          <p
            role={message.isError ? "alert" : "status"}
            className={message.isError ? "text-danger text-sm" : "text-success text-sm"}
          >
            {message.text}
          </p>
        )}
      </form>
    </Panel>
  );
}
