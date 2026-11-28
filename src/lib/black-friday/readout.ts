/**
 * What Admin > Black Friday shows: how many saw the pop-up, pressed its button, pressed pay in it,
 * and paid. Pure: the rows are read by src/lib/admin/black-friday-queries.ts.
 */

/** A payment is credited to the pop-up when it comes within this long after the person's first press. */
export const BLACK_FRIDAY_FOLLOW_DAYS = 4;

export interface BfRow {
  userId: string | null;
  at: string;
  country?: string | null;
  plan?: string | null;
  method?: string | null;
}

export interface BfOrder {
  userId: string;
  at: string;
  status: string;
  priceUsdCents: number;
}

export type BfOutcome = "paid" | "pay_pressed" | "pressed";

export interface BfPerson {
  userId: string;
  firstPressAt: string;
  country: string | null;
  outcome: BfOutcome;
  /** The plan of their paid order's press, else of their latest pay press, else of their button press. */
  plan: string | null;
  method: string | null;
  paidCents: number;
}

export interface BfStep {
  /** Every row (each opening or press), by members and visitors without an account. */
  total: number;
  /** Signed-in people, each counted once. */
  members: number;
  /** Rows by visitors without an account (presses, not people). */
  guests: number;
}

export interface BfReadout {
  shown: BfStep;
  pressed: BfStep;
  payPressed: BfStep;
  /** People who pressed the pop-up's button and then paid. */
  paidPeople: number;
  paidCents: number;
  people: BfPerson[];
  /** Rows by admins and editors, counted apart so a test can be seen to arrive. */
  staffRows: number;
}

function step(rows: BfRow[]): BfStep {
  return {
    total: rows.length,
    members: new Set(rows.flatMap((row) => (row.userId ? [row.userId] : []))).size,
    guests: rows.filter((row) => !row.userId).length,
  };
}

export function summarizeBlackFriday(input: {
  shown: BfRow[];
  pressed: BfRow[];
  payPressed: BfRow[];
  orders: BfOrder[];
  staffIds: ReadonlySet<string>;
}): BfReadout {
  const real = (rows: BfRow[]) =>
    rows.filter((row) => !row.userId || !input.staffIds.has(row.userId));
  const shown = real(input.shown);
  const pressed = real(input.pressed);
  const payPressed = real(input.payPressed);
  const staffRows =
    input.shown.length +
    input.pressed.length +
    input.payPressed.length -
    (shown.length + pressed.length + payPressed.length);

  // A person enters the table with their first press of the button, or of pay (a pay press always follows one).
  const firstPress = new Map<string, BfRow>();
  for (const row of [...pressed, ...payPressed].sort(
    (a, b) => Date.parse(a.at) - Date.parse(b.at),
  )) {
    if (row.userId && !firstPress.has(row.userId)) firstPress.set(row.userId, row);
  }

  const people: BfPerson[] = [...firstPress].map(([userId, first]) => {
    const from = Date.parse(first.at);
    const until = from + BLACK_FRIDAY_FOLLOW_DAYS * 24 * 60 * 60 * 1000;
    const paid = input.orders.filter(
      (order) =>
        order.userId === userId &&
        order.status === "fulfilled" &&
        Date.parse(order.at) >= from - 60_000 &&
        Date.parse(order.at) <= until,
    );
    const pays = payPressed
      .filter((row) => row.userId === userId)
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    const outcome: BfOutcome =
      paid.length > 0 ? "paid" : pays.length > 0 ? "pay_pressed" : "pressed";
    const country =
      [first, ...pays, ...shown.filter((row) => row.userId === userId)].find((row) => row.country)
        ?.country ?? null;
    return {
      userId,
      firstPressAt: first.at,
      country,
      outcome,
      plan: pays[0]?.plan ?? first.plan ?? null,
      method: pays[0]?.method ?? null,
      paidCents: paid.reduce((sum, order) => sum + order.priceUsdCents, 0),
    };
  });
  people.sort((a, b) => Date.parse(b.firstPressAt) - Date.parse(a.firstPressAt));

  const paidPeople = people.filter((person) => person.outcome === "paid");
  return {
    shown: step(shown),
    pressed: step(pressed),
    payPressed: step(payPressed),
    paidPeople: paidPeople.length,
    paidCents: paidPeople.reduce((sum, person) => sum + person.paidCents, 0),
    people,
    staffRows,
  };
}
