import { Elysia } from "elysia";
import { getTime } from "@bunup/common";

const startTime = getTime();

new Elysia()
  .get("/", () => {
    return `Package 2 Start time: ${startTime}`;
  })
  .listen(5020, ({ url }) => {
    console.info("Package 2 started", url.toString());
  });
