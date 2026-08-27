"use client";

import { useState } from "react";
import { joinSchema, type JoinPayload } from "@/lib/schema";
import { cn } from "@/lib/cn";

const fields = {
  year: [
    { value: "1", label: "Year 1" },
    { value: "2", label: "Year 2" },
    { value: "3", label: "Year 3" },
    { value: "4", label: "Year 4" },
    { value: "alumni", label: "Alumni" },
    { value: "other", label: "Other" },
  ],
  track: [
    { value: "ai", label: "Applied AI" },
    { value: "pm", label: "Product" },
    { value: "cloud", label: "Cloud" },
    { value: "other", label: "Other" },
  ],
  intent: [
    { value: "join", label: "Join the cell" },
    { value: "pitch", label: "Pitch a startup" },
    { value: "mentor", label: "Mentor" },
    { value: "sponsor", label: "Sponsor" },
  ],
} as const;

const empty: JoinPayload = {
  name: "",
  email: "",
  year: "1",
  track: "ai",
  intent: "join",
  message: "",
};

export function JoinForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "fail">(
    "idle",
  );

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = joinSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("loading");
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("ok");
      setValues(empty);
    } catch {
      setStatus("fail");
    }
  };

  if (status === "ok") {
    return (
      <div className="border border-brand bg-brand/10 p-8">
        <p className="font-mono text-[11px] tracking-[0.24em] text-brand uppercase">
          Signal received
        </p>
        <h2 className="font-display mt-3 text-3xl font-extrabold">
          You’re on the list.
        </h2>
        <p className="mt-3 text-sm leading-6 text-mute">
          We’ll ping you within 48 hours. Keep building in the meantime.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field
        label="Name"
        error={errors.name}
        htmlFor="name"
      >
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(event) =>
            setValues((current) => ({ ...current, name: event.target.value }))
          }
          className={inputClass}
        />
      </Field>
      <Field label="Email" error={errors.email} htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) =>
            setValues((current) => ({ ...current, email: event.target.value }))
          }
          className={inputClass}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Year" error={errors.year} htmlFor="year">
          <select
            id="year"
            value={values.year}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                year: event.target.value as JoinPayload["year"],
              }))
            }
            className={inputClass}
          >
            {fields.year.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Track" error={errors.track} htmlFor="track">
          <select
            id="track"
            value={values.track}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                track: event.target.value as JoinPayload["track"],
              }))
            }
            className={inputClass}
          >
            {fields.track.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Intent" error={errors.intent} htmlFor="intent">
          <select
            id="intent"
            value={values.intent}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                intent: event.target.value as JoinPayload["intent"],
              }))
            }
            className={inputClass}
          >
            {fields.intent.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Why you / what you’re building" error={errors.message} htmlFor="message">
        <textarea
          id="message"
          rows={5}
          maxLength={500}
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          className={cn(inputClass, "resize-none")}
          placeholder="Keep it under 500 characters. Tweet energy."
        />
      </Field>
      {status === "fail" ? (
        <p className="text-sm text-hot">
          Couldn’t send. Try again or email ecell@polariscampus.com.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold tracking-wide text-ink uppercase disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send it"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full border border-line bg-ink px-4 py-3 text-sm text-paper outline-none transition-colors focus:border-brand";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="font-mono text-[10px] tracking-[0.22em] text-mute uppercase">
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1 text-xs text-hot">{error}</p> : null}
    </label>
  );
}
