"use client";

import { useEffect, useState, useTransition } from "react";
import { ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/providers/locale-provider";
import { SecuritySection, phoneButton } from "@/components/settings/profile-v2/security-section";
import { profileV2Strings } from "@/components/settings/profile-v2/strings";
import {
  enrollMfaFactor,
  listMfaFactors,
  unenrollMfaFactor,
  verifyMfaEnrollment,
} from "@/lib/supabase/mfa-actions";
import type { MfaFactorSummary } from "@/lib/supabase/mfa-actions";

type Phase = "loading" | "off" | "on" | "enrolling";

/** Settings' "Two-factor authentication" section — enroll (QR + verify), and disable, a TOTP factor for the signed-in learner. See mfa-actions.ts for every call this makes. */
export function TwoFactorSettings({ look }: { look?: "phone" } = {}) {
  const { t, locale } = useLocale();
  const [phase, setPhase] = useState<Phase>("loading");
  const [factors, setFactors] = useState<MfaFactorSummary[]>([]);
  const [enrollment, setEnrollment] = useState<{
    factorId: string;
    qrCode: string;
    secret: string;
  } | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    listMfaFactors().then((result) => {
      setFactors(result);
      setPhase(result.some((f) => f.status === "verified") ? "on" : "off");
    });
  }, []);

  function startEnroll() {
    setError(null);
    setSuccess(null);
    startTransition(async () => {
      const result = await enrollMfaFactor();
      if (result.error || !result.factorId || !result.qrCode || !result.secret) {
        setError(result.error ?? t.twoFactor.genericError);
        return;
      }
      setEnrollment({ factorId: result.factorId, qrCode: result.qrCode, secret: result.secret });
      setPhase("enrolling");
    });
  }

  function cancelEnroll() {
    const factorId = enrollment?.factorId;
    setEnrollment(null);
    setCode("");
    setError(null);
    setPhase("off");
    // Best-effort cleanup of the unverified factor — not worth blocking the
    // UI on, since a stale unverified factor grants no access either way.
    if (factorId) void unenrollMfaFactor(factorId);
  }

  function submitVerify() {
    if (!enrollment) return;
    setError(null);
    startTransition(async () => {
      const result = await verifyMfaEnrollment(enrollment.factorId, code);
      if (result.error) {
        setError(t.twoFactor.invalidCode);
        return;
      }
      setEnrollment(null);
      setCode("");
      setSuccess(t.twoFactor.enabledSuccess);
      setPhase("on");
      setFactors(await listMfaFactors());
    });
  }

  function disable() {
    const verifiedFactor = factors.find((f) => f.status === "verified");
    if (!verifiedFactor) return;
    if (!window.confirm(t.twoFactor.disableConfirm)) return;
    setError(null);
    startTransition(async () => {
      const result = await unenrollMfaFactor(verifiedFactor.id);
      if (result.error) {
        setError(result.error);
        return;
      }
      setSuccess(t.twoFactor.disabledSuccess);
      setPhase("off");
      setFactors([]);
    });
  }

  if (look === "phone") {
    const s = profileV2Strings(locale);
    const on = phase === "on";
    return (
      <SecuritySection
        icon={<ShieldCheck />}
        tint={{ fill: "#1f3a33", ink: "#34d399" }}
        title={t.twoFactor.heading}
        subtitle={t.twoFactor.subtitle}
        badge={
          phase === "loading" ? null : (
            <span
              className="rounded-full px-2.5 py-0.5 text-[12px] font-bold"
              style={
                on
                  ? { background: "#1f3a33", color: "#34d399" }
                  : { background: "#2a2a2d", color: "#9a9a9e" }
              }
            >
              {on ? s.twoFactorOn : s.twoFactorOff}
            </span>
          )
        }
      >
        <div className="flex flex-col gap-4">
          {phase === "loading" && <div className="h-12 animate-pulse rounded-2xl bg-[#2a2a2d]" />}
          {phase === "off" && (
            <button
              type="button"
              onClick={startEnroll}
              disabled={isPending}
              className={phoneButton.primary}
            >
              {t.twoFactor.enable}
            </button>
          )}
          {phase === "on" && (
            <button
              type="button"
              onClick={disable}
              disabled={isPending}
              className={phoneButton.danger}
            >
              {t.twoFactor.disable}
            </button>
          )}
          {phase === "enrolling" && enrollment && (
            <div className="flex flex-col gap-4">
              <p className="text-[14px] leading-snug text-[#c7c7cc]">
                {t.twoFactor.scanInstructions}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element -- a data: URI from Supabase's own MFA enroll response, not an optimizable remote asset */}
              <img
                src={enrollment.qrCode}
                alt=""
                className="mx-auto size-44 rounded-2xl bg-white p-2"
              />
              <p className="text-[12.5px] break-all text-[#9a9a9e]">
                {t.twoFactor.secretFallback}{" "}
                <code className="rounded bg-[#2a2a2d] px-1.5 py-0.5 text-white">
                  {enrollment.secret}
                </code>
              </p>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="mfa-code" className="text-[14px] font-semibold text-[#c7c7cc]">
                  {t.twoFactor.codeLabel}
                </label>
                <input
                  id="mfa-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={code}
                  onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
                  placeholder={t.twoFactor.codePlaceholder}
                  className="h-12 w-full rounded-2xl border border-transparent bg-[#2a2a2d] px-4 text-center text-[20px] tracking-[0.4em] text-white outline-none focus:border-[#4f8ef7]"
                />
              </div>
              <button
                type="button"
                onClick={submitVerify}
                disabled={isPending || code.length !== 6}
                className={phoneButton.primary}
              >
                {isPending ? t.twoFactor.verifying : t.twoFactor.verify}
              </button>
              <button
                type="button"
                onClick={cancelEnroll}
                disabled={isPending}
                className={phoneButton.quiet}
              >
                {t.twoFactor.cancel}
              </button>
            </div>
          )}
          {error && (
            <p role="alert" className="text-[14px] text-[#ff7b7b]">
              {error}
            </p>
          )}
          {success && <p className="text-[14px] text-[#30c45e]">{success}</p>}
        </div>
      </SecuritySection>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          {t.twoFactor.heading}
          {phase === "on" && <Badge variant="success">{t.twoFactor.enabledBadge}</Badge>}
        </CardTitle>
        <CardDescription>{t.twoFactor.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {phase === "loading" && <p className="text-muted-foreground text-sm">…</p>}

        {phase === "off" && (
          <Button onClick={startEnroll} disabled={isPending} className="w-fit">
            {t.twoFactor.enable}
          </Button>
        )}

        {phase === "on" && (
          <Button variant="outline" onClick={disable} disabled={isPending} className="w-fit">
            {t.twoFactor.disable}
          </Button>
        )}

        {phase === "enrolling" && enrollment && (
          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-sm">{t.twoFactor.scanInstructions}</p>
            {/* eslint-disable-next-line @next/next/no-img-element -- a data: URI from Supabase's own MFA enroll response, not an optimizable remote asset */}
            <img src={enrollment.qrCode} alt="" className="size-40 rounded-lg border" />
            <p className="text-muted-foreground text-xs">
              {t.twoFactor.secretFallback}{" "}
              <code className="bg-muted rounded px-1.5 py-0.5">{enrollment.secret}</code>
            </p>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="mfa-code" className="text-sm font-medium">
                {t.twoFactor.codeLabel}
              </label>
              <input
                id="mfa-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
                placeholder={t.twoFactor.codePlaceholder}
                className="border-input bg-background h-10 w-40 rounded-lg border px-3 text-center text-lg tracking-widest"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={submitVerify} disabled={isPending || code.length !== 6}>
                {isPending ? t.twoFactor.verifying : t.twoFactor.verify}
              </Button>
              <Button variant="ghost" onClick={cancelEnroll} disabled={isPending}>
                {t.twoFactor.cancel}
              </Button>
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="text-danger text-sm">
            {error}
          </p>
        )}
        {success && <p className="text-success text-sm">{success}</p>}
      </CardContent>
    </Card>
  );
}
