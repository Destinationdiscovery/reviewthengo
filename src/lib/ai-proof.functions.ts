import { createServerFn } from "@tanstack/react-start";
import { getAiVisitorLogData } from "@/lib/ai-proof.server";

export const fetchAiVisitorLog = createServerFn({ method: "GET" }).handler(async () =>
  getAiVisitorLogData(),
);
