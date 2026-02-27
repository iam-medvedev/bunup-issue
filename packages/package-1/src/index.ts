import { Elysia } from "elysia";
import { getTime } from "@bunup/common";

const startTime = getTime();

new Elysia()
  .get("/", () => {
    return `Package 1 Start time: ${startTime}`;
  })
  .listen(5010, ({ url }) => {
    console.info("Package 1 started", url.toString());
  });
