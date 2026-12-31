import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { deadlineReminderInput } from "./deadline-reminder";
import { deleteDeadlineReminder, saveDeadlineReminder } from "./deadline-reminder.server";

export const submitDeadlineReminder = createServerFn({ method: "POST" })
  .inputValidator((data) => deadlineReminderInput.parse(data))
  .handler(async ({ data }) => saveDeadlineReminder(data));

export const removeDeadlineReminder = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: z.string().min(20).max(200) }).parse(data))
  .handler(async ({ data }) => deleteDeadlineReminder(data.token));
