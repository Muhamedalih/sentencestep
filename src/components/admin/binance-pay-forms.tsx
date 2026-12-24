"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { answerAr } from "@/lib/admin/arabic";
import type { ActionResult } from "@/lib/admin/content-actions";
import type { BinancePaySettings } from "@/lib/billing/binance/settings";
import {
  closeBinanceOrder,
  ignoreBinanceTransfer,
  linkBinanceTransfer,
  saveBinancePaySettings,
} from "@/lib/admin/binance-pay-actions";

type AdminAction = (previous: ActionResult | null, formData: FormData) => Promise<ActionResult>;

function Message({ state }: { state: ActionResult | null }) {
  if (state?.error) {
    return (
      <p role="alert" className="text-danger text-xs">
        {answerAr(state.error)}
      </p>
    );
  }
  if (state?.success) return <p className="text-success text-xs">{answerAr(state.success)}</p>;
  return null;
}

/** One button that runs one admin action with a few hidden values, and says what happened under itself. */
function ActionForm({
  action,
  fields,
  label,
  variant = "outline",
  confirmText,
}: {
  action: AdminAction;
  fields: Record<string, string>;
  label: string;
  variant?: "outline" | "default" | "ghost";
  confirmText?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <form
      action={formAction}
      className="flex flex-col gap-1"
      onSubmit={(event) => {
        if (confirmText && !window.confirm(confirmText)) event.preventDefault();
      }}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <Button type="submit" size="sm" variant={variant} disabled={pending}>
        <span>{pending ? "لحظة…" : label}</span>
      </Button>
      <Message state={state} />
    </form>
  );
}

export function LinkTransferButton({
  transferId,
  orderId,
  label,
}: {
  transferId: string;
  orderId: string;
  label: string;
}) {
  return (
    <ActionForm
      action={linkBinanceTransfer}
      fields={{ transferId, orderId }}
      label={label}
      variant="default"
      confirmText="ربط هذا التحويل بالطلب وتفعيل البريميوم لصاحبه؟"
    />
  );
}

export function IgnoreTransferButton({ transferId }: { transferId: string }) {
  return (
    <ActionForm
      action={ignoreBinanceTransfer}
      fields={{ transferId }}
      label="تجاهل"
      confirmText="تجاهل هذا التحويل؟ يختفي من القائمة ولا يفعّل شيئًا."
    />
  );
}

export function CloseOrderButton({ orderId }: { orderId: string }) {
  return (
    <ActionForm
      action={closeBinanceOrder}
      fields={{ orderId }}
      label="أغلق الطلب"
      confirmText="إغلاق هذا الطلب؟ إن وصل تحويل لاحقًا تستطيع ربطه بيدك."
    />
  );
}

export function BinancePaySettingsForm({ settings }: { settings: BinancePaySettings }) {
  const [state, formAction, pending] = useActionState(saveBinancePaySettings, null);

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        رقم باينانس الذي يُحوَّل إليه
        <Input
          name="binanceId"
          defaultValue={settings.binanceId}
          inputMode="numeric"
          autoComplete="off"
          required
        />
        <span className="text-muted-foreground text-xs font-normal">
          الرقم الموجود في Pay بجانب اسمك. أرقام فقط.
        </span>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        الاسم الذي يظهر للمرسل في باينانس
        <Input name="displayName" defaultValue={settings.displayName} maxLength={40} required />
        <span className="text-muted-foreground text-xs font-normal">
          يظهر في صفحة الدفع ليتأكد المشترك من الحساب.
        </span>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        عدد الطلبات في اليوم (0 يوقف الزر)
        <Input
          name="dailyOrderCap"
          type="number"
          min={0}
          max={200}
          defaultValue={settings.dailyOrderCap}
          required
        />
        <span className="text-muted-foreground text-xs font-normal">تُحسب خلال آخر 24 ساعة.</span>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        نقبل الدفع المتأخر لمدة (ساعات)
        <Input
          name="latePaymentHours"
          type="number"
          min={1}
          max={168}
          defaultValue={settings.latePaymentHours}
          required
        />
        <span className="text-muted-foreground text-xs font-normal">
          التحويل الذي يحمل رمز الطلب ويصل بعد انتهاء ساعته يُقبل خلال هذه المدة.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input
          type="checkbox"
          name="autoActivate"
          defaultChecked={settings.autoActivate}
          className="mt-1 size-4"
        />
        <span>
          <span className="font-medium">فعّل البريميوم تلقائيًا</span>
          <span className="text-muted-foreground block text-xs">
            عندما يحمل التحويل رمز الطلب نفسه ويغطي سعره. إن أطفأته ينتظرك كل تحويل هنا لتربطه.
          </span>
        </span>
      </label>
      <div className="flex flex-col gap-1 sm:col-span-2">
        <Button type="submit" disabled={pending} className="w-fit">
          {pending ? "جارٍ الحفظ…" : "احفظ الإعدادات"}
        </Button>
        <Message state={state} />
      </div>
    </form>
  );
}
