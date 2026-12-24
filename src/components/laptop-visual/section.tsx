import type { ReactNode } from "react";

import lap from "./lap.module.css";

/**
 * A section's page on a laptop (permission laptopVisual): the phone look's own page inside the laptop's one
 * frame. `data-lap` turns on the wide values beside the phone's (ui.module.css and its neighbours), so the
 * levels, «up next» and the cards stand in the same places in every section.
 */
export function LaptopSection({ children }: { children: ReactNode }) {
  return (
    <div className={lap.wrap} data-lap="">
      {children}
    </div>
  );
}
