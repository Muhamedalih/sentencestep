"use client";

import styles from "./ui.module.css";

export interface LevelTile {
  key: string;
  name: string;
  /** The level's own code (A1–A2), before the count. */
  code: string;
  /** Done of total, with a bar; left out where nothing is counted. */
  done?: number;
  total?: number;
}

/** One row of levels, the same on every page: the name, how much of it is done, and a thin green bar. */
export function LevelTiles({
  items,
  current,
  label,
  onPick,
}: {
  items: readonly LevelTile[];
  current: string;
  label: string;
  onPick: (key: string) => void;
}) {
  return (
    <div className={styles.levels} data-n={items.length} role="group" aria-label={label}>
      {items.map((item) => {
        const counted = item.done !== undefined && Boolean(item.total);
        const share = counted ? Math.min(1, item.done! / item.total!) : 0;
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={item.key === current}
            data-on={item.key === current ? "" : undefined}
            onClick={() => onPick(item.key)}
          >
            <span dir="auto">{item.name}</span>
            <small>
              <bdi dir="ltr">
                {[item.code, counted ? `${item.done}/${item.total}` : ""].filter(Boolean).join(" ")}
              </bdi>
            </small>
            {counted && (
              <i>
                <u style={{ width: share > 0 ? `max(9px, ${Math.round(share * 100)}%)` : 0 }} />
              </i>
            )}
          </button>
        );
      })}
    </div>
  );
}
