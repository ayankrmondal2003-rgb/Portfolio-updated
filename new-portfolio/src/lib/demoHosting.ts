/** Free hosts that put an idle app to sleep; the first visit has to wake it up. */
const SLEEPY_HOSTS = [/\.onrender\.com$/i];

export function isSleepyDemo(url?: string): boolean {
  if (!url) return false;
  try {
    const { hostname } = new URL(url);
    return SLEEPY_HOSTS.some((pattern) => pattern.test(hostname));
  } catch {
    return false;
  }
}

export const SLEEPY_DEMO_NOTE =
  "Free hosting: the demo sleeps when idle and may take 30–60 seconds to wake up on the first visit.";
