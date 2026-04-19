"use client";

import { useReducer, useState } from "react";

import {
  budgetOptions,
  companySizeOptions,
  contactFormSchema,
  industryOptions,
  serviceOptions,
  timelineOptions,
  type ContactFormValues,
} from "@/types";
import { Button } from "@/components/ui/Button";

type Step = 1 | 2 | 3 | 4 | 5;

interface FormState {
  step: Step;
  values: ContactFormValues;
}

type Action =
  | { type: "set"; key: keyof ContactFormValues; value: ContactFormValues[keyof ContactFormValues] }
  | { type: "next" }
  | { type: "back" }
  | { type: "reset" };

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  companySize: "1-10",
  industry: "events-concerts",
  servicesNeeded: ["software-product-design"],
  timeline: "asap",
  budget: "under-10k",
  description: "",
};

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "set":
      return {
        ...state,
        values: {
          ...state.values,
          [action.key]: action.value,
        },
      };
    case "next":
      return { ...state, step: Math.min(5, state.step + 1) as Step };
    case "back":
      return { ...state, step: Math.max(1, state.step - 1) as Step };
    case "reset":
      return { step: 1, values: initialValues };
    default:
      return state;
  }
}

function validateStep(step: Step, values: ContactFormValues) {
  if (step === 1) {
    return contactFormSchema.pick({ name: true, email: true, company: true }).safeParse(values);
  }
  if (step === 2) {
    return contactFormSchema.pick({ companySize: true, industry: true }).safeParse(values);
  }
  if (step === 3) {
    return contactFormSchema.pick({ servicesNeeded: true }).safeParse(values);
  }
  if (step === 4) {
    return contactFormSchema.pick({ timeline: true, budget: true }).safeParse(values);
  }
  return contactFormSchema.pick({ description: true }).safeParse(values);
}

export function ContactForm() {
  const [state, dispatch] = useReducer(reducer, { step: 1, values: initialValues });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onNext = () => {
    const result = validateStep(state.step, state.values);
    if (!result.success) {
      setError(result.error.issues[0]?.message || "Please check your inputs.");
      return;
    }

    setError(null);
    dispatch({ type: "next" });
  };

  const onSubmit = async () => {
    const parsed = contactFormSchema.safeParse(state.values);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your inputs.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !data.success) {
        setError(data.error || "Submission failed. Please retry.");
        return;
      }

      setMessage("Thanks. We'll be in touch within 24 hours.");
      dispatch({ type: "reset" });
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="surface p-6">
      <p className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">Step {state.step} of 5</p>
      <div className="mt-2 h-1 w-full rounded bg-white/10">
        <div className="h-full rounded bg-[var(--accent)]" style={{ width: `${(state.step / 5) * 100}%` }} />
      </div>

      <div className="mt-5 grid gap-4">
        {state.step === 1 ? (
          <>
            <label className="grid gap-1 text-sm">
              Name
              <input
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.name}
                onChange={(event) => dispatch({ type: "set", key: "name", value: event.target.value })}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Email
              <input
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                type="email"
                value={state.values.email}
                onChange={(event) => dispatch({ type: "set", key: "email", value: event.target.value })}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Company
              <input
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.company}
                onChange={(event) => dispatch({ type: "set", key: "company", value: event.target.value })}
              />
            </label>
          </>
        ) : null}

        {state.step === 2 ? (
          <>
            <label className="grid gap-1 text-sm">
              Company size
              <select
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.companySize}
                onChange={(event) =>
                  dispatch({ type: "set", key: "companySize", value: event.target.value as ContactFormValues["companySize"] })
                }
              >
                {companySizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              Industry
              <select
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.industry}
                onChange={(event) =>
                  dispatch({ type: "set", key: "industry", value: event.target.value as ContactFormValues["industry"] })
                }
              >
                {industryOptions.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : null}

        {state.step === 3 ? (
          <div>
            <p className="text-sm">Services needed</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {serviceOptions.map((service) => {
                const selected = state.values.servicesNeeded.includes(service);
                return (
                  <button
                    key={service}
                    className={`rounded-full border px-3 py-1.5 text-sm ${
                      selected ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--border)]"
                    }`}
                    type="button"
                    onClick={() => {
                      const next = selected
                        ? state.values.servicesNeeded.filter((item) => item !== service)
                        : [...state.values.servicesNeeded, service];

                      dispatch({ type: "set", key: "servicesNeeded", value: next });
                    }}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {state.step === 4 ? (
          <>
            <label className="grid gap-1 text-sm">
              Timeline
              <select
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.timeline}
                onChange={(event) =>
                  dispatch({ type: "set", key: "timeline", value: event.target.value as ContactFormValues["timeline"] })
                }
              >
                {timelineOptions.map((timeline) => (
                  <option key={timeline} value={timeline}>
                    {timeline}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              Budget
              <select
                className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
                value={state.values.budget}
                onChange={(event) =>
                  dispatch({ type: "set", key: "budget", value: event.target.value as ContactFormValues["budget"] })
                }
              >
                {budgetOptions.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : null}

        {state.step === 5 ? (
          <label className="grid gap-1 text-sm">
            Brief description
            <textarea
              className="min-h-28 rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
              value={state.values.description}
              onChange={(event) => dispatch({ type: "set", key: "description", value: event.target.value })}
            />
          </label>
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm text-[var(--danger)]">{error}</p> : null}
      {message ? <p className="mt-4 text-sm text-[var(--success)]">{message}</p> : null}

      <div className="mt-5 flex items-center gap-3">
        {state.step > 1 ? (
          <Button type="button" variant="outline" onClick={() => dispatch({ type: "back" })}>
            Back
          </Button>
        ) : null}

        {state.step < 5 ? (
          <Button type="button" onClick={onNext}>
            Next
          </Button>
        ) : (
          <Button type="button" onClick={onSubmit} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit"}
          </Button>
        )}
      </div>
    </div>
  );
}
