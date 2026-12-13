import { configure, getConsoleSink, getLogger } from "@logtape/logtape";

export const logger = getLogger("@vegelivery/api");

export async function configureLogger() {
  await configure({
    sinks: { console: getConsoleSink() },
    loggers: [{ category: ["hono"], sinks: ["console"], lowestLevel: "info" }],
  });
}
