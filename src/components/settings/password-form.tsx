"use client";

import { useActionState, useEffect, useRef } from "react";
import { KeyRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordInput } from "@/components/ui/password-input";
import { useLocale } from "@/components/providers/locale-provider";
import {
  SecuritySection,
  phoneButton,
  phoneField,
} from "@/components/settings/profile-v2/security-section";
import { profileV2Strings } from "@/components/settings/profile-v2/strings";
import { updatePasswordAction } from "@/lib/supabase/auth-actions";
import type { AuthActionState } from "@/lib/supabase/auth-actions";

const initialState: AuthActionState = {};

/** `look="phone"`: the phone Security page's own look (permission profileV2); the form itself is the same. */
export function PasswordForm({ look }: { look?: "phone" } = {}) {
  const [state, formAction, pending] = useActionState(updatePasswordAction, initialState);
  const { t, locale } = useLocale();
  const formRef = useRef<HTMLFormElement>(null);

  // Never leave a just-set password sitting in the fields after success —
  // especially relevant here since PasswordInput lets it be toggled visible.
  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state?.success]);

  if (look === "phone") {
    const s = profileV2Strings(locale);
    return (
      <SecuritySection
        icon={<KeyRound />}
        tint={{ fill: "#2f2f4f", ink: "#8b8cf6" }}
        title={t.settings.passwordHeading}
        subtitle={t.settings.passwordSubtitle}
      >
        <form ref={formRef} action={formAction} className="flex flex-col gap-4" noValidate>
          <input type="hidden" name="context" value="settings" />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-password" className="text-[14px] font-semibold text-[#c7c7cc]">
              {t.settings.newPasswordLabel}
            </label>
            <PasswordInput
              id="new-password"
              name="password"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder={s.passwordHint}
              aria-invalid={Boolean(state?.error)}
              showLabel={t.auth.showPassword}
              hideLabel={t.auth.hidePassword}
              className={phoneField}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirm-password" className="text-[14px] font-semibold text-[#c7c7cc]">
              {t.settings.confirmPasswordLabel}
            </label>
            <PasswordInput
              id="confirm-password"
              name="confirmPassword"
              autoComplete="new-password"
              required
              minLength={8}
              aria-invalid={Boolean(state?.error)}
              showLabel={t.auth.showPassword}
              hideLabel={t.auth.hidePassword}
              className={phoneField}
            />
          </div>
          {state?.error && (
            <p role="alert" className="text-[14px] text-[#ff7b7b]">
              {state.error}
            </p>
          )}
          {state?.success && <p className="text-[14px] text-[#30c45e]">{state.success}</p>}
          <button type="submit" disabled={pending} className={`mt-1 ${phoneButton.primary}`}>
            {pending ? t.settings.updatingPassword : t.settings.updatePassword}
          </button>
        </form>
      </SecuritySection>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{t.settings.passwordHeading}</CardTitle>
        <CardDescription>{t.settings.passwordSubtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="flex flex-col gap-4" noValidate>
          <input type="hidden" name="context" value="settings" />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-password" className="text-sm font-medium">
              {t.settings.newPasswordLabel}
            </label>
            <PasswordInput
              id="new-password"
              name="password"
              autoComplete="new-password"
              required
              minLength={8}
              aria-invalid={Boolean(state?.error)}
              showLabel={t.auth.showPassword}
              hideLabel={t.auth.hidePassword}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirm-password" className="text-sm font-medium">
              {t.settings.confirmPasswordLabel}
            </label>
            <PasswordInput
              id="confirm-password"
              name="confirmPassword"
              autoComplete="new-password"
              required
              minLength={8}
              aria-invalid={Boolean(state?.error)}
              showLabel={t.auth.showPassword}
              hideLabel={t.auth.hidePassword}
            />
          </div>

          {state?.error && (
            <p role="alert" className="text-danger text-sm">
              {state.error}
            </p>
          )}
          {state?.success && <p className="text-success text-sm">{state.success}</p>}

          <Button type="submit" disabled={pending} className="w-fit">
            {pending ? t.settings.updatingPassword : t.settings.updatePassword}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
