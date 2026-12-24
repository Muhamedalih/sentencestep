/**
 * The parts of the browser's error monitoring this site uses. Always import() this file, never the whole
 * "@sentry/nextjs": taking the whole package also downloads its session recorder, which is off here, and
 * that is more than half of its size.
 */
export { captureException, captureRouterTransitionStart, init } from "@sentry/nextjs";
