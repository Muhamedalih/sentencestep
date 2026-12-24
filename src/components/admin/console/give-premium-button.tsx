"use client";

import { useRouter } from "next/navigation";

import { rememberEmail } from "@/components/admin/console/prefill-email";
import { BTN2 } from "@/components/admin/console/ui";

/** Opens the Give Premium form with this learner's email already written. */
export function GivePremiumButton({ email }: { email: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={BTN2}
      onClick={() => {
        rememberEmail(email);
        router.push("/admin/premium");
      }}
    >
      <span>أعطه بريميوم</span>
    </button>
  );
}
