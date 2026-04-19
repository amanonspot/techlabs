"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";

export function InlineCtaForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  if (submitted) {
    return <p className="text-sm text-[var(--success)]">Thanks. We will share the audit brief shortly.</p>;
  }

  return (
    <form className="card mt-8 flex flex-col gap-3 p-4 sm:flex-row" onSubmit={onSubmit}>
      <input
        className="w-full rounded-md border border-[var(--border)] bg-transparent px-3 py-2"
        type="email"
        placeholder="Enter your work email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Button type="submit">Get a free audit</Button>
    </form>
  );
}
