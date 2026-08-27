import { z } from "zod";

export const joinSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name is too short.")
    .max(60, "Name is too long."),
  email: z.string().trim().email("That email looks off."),
  year: z.enum(["1", "2", "3", "4", "alumni", "other"]),
  track: z.enum(["ai", "pm", "cloud", "other"]),
  intent: z.enum(["join", "pitch", "mentor", "sponsor"]),
  message: z
    .string()
    .trim()
    .min(12, "Give us at least a sentence.")
    .max(500, "Keep it under 500 characters."),
});

export type JoinPayload = z.infer<typeof joinSchema>;
