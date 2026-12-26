/**
 * How many ids one `.in(...)` filter may carry. The ids travel in the request address, and PostgREST
 * repeats that address in its `Content-Location` response header; Node's HTTP client refuses response
 * headers over 16 KB, so one request naming about 400 ids fails every time (HeadersOverflowError).
 */
const CHUNK = 100;

/** Runs an `.in(...)` read over any number of ids, a hundred at a time. Throws on the first error. */
export async function chunked<T>(
  ids: string[],
  query: (chunk: string[]) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await query(ids.slice(i, i + CHUNK));
    if (error) throw error;
    rows.push(...(data ?? []));
  }
  return rows;
}
