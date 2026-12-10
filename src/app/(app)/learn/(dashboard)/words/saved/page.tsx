import { redirect } from "next/navigation";

/** The saved words live in «محفوظاتي» now; this old address keeps working. */
export default function OldSavedWordsPage() {
  redirect("/learn/saved?tab=words");
}
