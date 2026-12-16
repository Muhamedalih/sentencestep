"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLocale } from "@/components/providers/locale-provider";
import { MAP_LEVELS, STOP_ORDER, type MapSeries, type StopKind } from "@/lib/home-maps/model";
import { NO_STOP, type StopPin } from "@/lib/home-maps/pins";
import { loadMapStopsAction, saveMapStopsAction } from "@/lib/home-maps/stop-actions";
import type { StopItem } from "@/lib/home-maps/stop-items";
import { homeMapsStrings, stopsEditorStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";

import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";

/** Every stop is a text from Passages. */
const KINDS: readonly StopKind[] = ["text"];

/**
 * The Admin's editor of one series' stops, from the bottom of the phone: six places, and for each the
 * automatic rule, no stop, or one story, video or text picked from a list. Nothing is saved until
 * «حفظ»; what is saved shows to everyone who has the map.
 */
export function StopsEditor({ series, onClose }: { series: MapSeries; onClose: () => void }) {
  const { locale } = useLocale();
  const router = useRouter();
  const s = homeMapsStrings(locale);
  const e = stopsEditorStrings(locale);
  const [items, setItems] = useState<StopItem[] | null>(null);
  const [saved, setSaved] = useState<StopPin[]>([]);
  const [places, setPlaces] = useState<StopPin[]>([]);
  const [problem, setProblem] = useState<"load" | "save" | null>(null);
  const [place, setPlace] = useState<number | null>(null);
  const [kind, setKind] = useState<StopKind>("text");
  const [level, setLevel] = useState(series.level);
  const [search, setSearch] = useState("");
  const [saving, startSaving] = useTransition();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gone = false;
    loadMapStopsAction(series.id)
      .catch(() => null)
      .then((found) => {
        if (gone) return;
        if (!found) {
          setProblem("load");
          return;
        }
        setItems(found.items);
        setSaved(found.places);
        setPlaces(found.places);
      });
    return () => {
      gone = true;
    };
  }, [series.id]);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    return () => before?.focus?.({ preventScroll: true });
  }, []);

  const byKey = new Map((items ?? []).map((item) => [item.key, item]));
  const changed = places.some((value, index) => value !== saved[index]);
  const wanted = search.trim().toLowerCase();
  const list = (items ?? []).filter(
    (item) =>
      item.kind === kind &&
      (wanted ? item.title.toLowerCase().includes(wanted) : item.level === level),
  );

  const open = (index: number) => {
    const now = byKey.get(places[index] ?? "");
    setKind(now?.kind ?? STOP_ORDER[index]!);
    setLevel(now?.level ?? series.level);
    setSearch("");
    setPlace(index);
    panel.current?.scrollTo({ top: 0 });
  };
  const choose = (value: StopPin) => {
    setPlaces((was) => was.map((one, index) => (index === place ? value : one)));
    setProblem(null);
    setPlace(null);
    panel.current?.scrollTo({ top: 0 });
  };
  const save = () =>
    startSaving(async () => {
      const result = await saveMapStopsAction(series.id, places).catch(() => ({ ok: false }));
      if (!result.ok) {
        setProblem("save");
        return;
      }
      router.refresh();
      onClose();
    });

  return (
    <>
      <LockBodyScroll />
      <div className={styles.veil} onClick={changed ? undefined : onClose} />
      <div
        ref={panel}
        tabIndex={-1}
        className={`${styles.sheet} ${styles.editor}`}
        role="dialog"
        aria-modal="true"
        aria-label={e.title}
        dir={locale === "ar" ? "rtl" : "ltr"}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (place !== null) setPlace(null);
          else onClose();
        }}
      >
        <button type="button" className={styles.close} aria-label={s.close} onClick={onClose}>
          <MapIcon name="close" size={18} />
        </button>
        <div className={styles.sheetHead}>
          <div>
            <p>{series.title}</p>
            <h3>{place === null ? e.title : e.between(place + 1)}</h3>
          </div>
        </div>

        {problem === "load" ? (
          <p className={styles.editorNote} role="alert">
            {e.loadFailed}
          </p>
        ) : !items ? (
          <p className={styles.editorNote}>{e.loading}</p>
        ) : place === null ? (
          <>
            <p className={styles.editorNote}>{e.note}</p>
            {places.slice(0, series.episodes.length - 1).map((value, index) => {
              const item = byKey.get(value ?? "");
              const usual = STOP_ORDER[index]!;
              return (
                <button
                  key={index}
                  type="button"
                  className={styles.placeRow}
                  onClick={() => open(index)}
                >
                  <i data-set={value ? "" : undefined}>
                    <MapIcon name={value === NO_STOP ? "close" : (item?.kind ?? usual)} size={18} />
                  </i>
                  <span>
                    <small>{e.between(index + 1)}</small>
                    <b>
                      {value === NO_STOP
                        ? e.none
                        : (item?.title ?? `${e.automatic} · ${s.stop[usual]}`)}
                    </b>
                  </span>
                  <em>{e.change}</em>
                </button>
              );
            })}
            {problem === "save" && (
              <p className={styles.editorNote} role="alert">
                {e.saveFailed}
              </p>
            )}
            <button
              type="button"
              className={styles.big}
              disabled={!changed || saving}
              data-waiting={!changed || saving ? "" : undefined}
              onClick={save}
            >
              {saving ? e.saving : e.save}
            </button>
          </>
        ) : (
          <>
            <button type="button" className={styles.editorBack} onClick={() => setPlace(null)}>
              {e.back}
            </button>
            <div className={styles.choices}>
              <button type="button" aria-pressed={!places[place]} onClick={() => choose(null)}>
                {e.automatic}
              </button>
              <button
                type="button"
                aria-pressed={places[place] === NO_STOP}
                onClick={() => choose(NO_STOP)}
              >
                {e.none}
              </button>
            </div>
            {KINDS.length > 1 && (
              <div className={styles.choices}>
                {KINDS.map((one) => (
                  <button
                    key={one}
                    type="button"
                    aria-pressed={one === kind}
                    onClick={() => setKind(one)}
                  >
                    {s.stop[one]}
                  </button>
                ))}
              </div>
            )}
            <input
              type="search"
              className={styles.editorSearch}
              value={search}
              dir="auto"
              placeholder={e.search}
              aria-label={e.search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {!wanted && (
              <div className={styles.choices} dir="ltr">
                {MAP_LEVELS.map((one) => (
                  <button
                    key={one}
                    type="button"
                    aria-pressed={one === level}
                    onClick={() => setLevel(one)}
                  >
                    {cefrLevelCode(one)}
                  </button>
                ))}
              </div>
            )}
            <div dir="ltr">
              {list.map((item) => {
                const elsewhere = places.findIndex(
                  (value, index) => value === item.key && index !== place,
                );
                const about = [
                  wanted ? cefrLevelCode(item.level) : "",
                  item.isFree ? s.free : s.premium,
                ];
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={styles.itemRow}
                    aria-pressed={places[place] === item.key}
                    disabled={elsewhere >= 0}
                    onClick={() => choose(item.key)}
                  >
                    <b dir="auto">{item.title}</b>
                    <small dir="auto">
                      {elsewhere >= 0
                        ? e.between(elsewhere + 1)
                        : about.filter(Boolean).join(" · ")}
                    </small>
                  </button>
                );
              })}
            </div>
            {list.length === 0 && <p className={styles.editorNote}>{e.nothing}</p>}
          </>
        )}
      </div>
    </>
  );
}
