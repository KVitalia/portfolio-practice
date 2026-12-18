"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { FormField } from "../FormField";
import { Button } from "../Button";
import { AnimatedWords } from "../AnimatedWords";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { submitContactForm, type ContactFormState } from "./contactFormAction";

const fieldLabels: Record<"name" | "email" | "message", string> = {
  name: "Name",
  email: "Email",
  message: "Message",
};

const initialContactFormState: ContactFormState = {
  values: { name: "", email: "", message: "" },
  errors: {},
  success: false,
  sendError: false,
};

export function Contacts({ id, showContactsPageLink }: { id?: string; showContactsPageLink?: boolean }) {
  const [state, formAction, pending] = useActionState(submitContactForm, initialContactFormState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const scope = useScrollReveal<HTMLDivElement>();
  const errorEntries = Object.entries(state.errors) as [keyof typeof fieldLabels, string][];

  useEffect(() => {
    if (errorEntries.length > 0) {
      summaryRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on a fresh action result
  }, [state]);

  return (
    <section id={id} className="w-full px-6 md:px-8">
      <div ref={scope} className="mx-auto flex w-full max-w-page flex-col items-center gap-8">
        <h2 className="w-full text-center text-heading text-ink">
          <AnimatedWords text="Get in Touch" />
        </h2>
        <p data-reveal="text" className="translate-y-4 text-lead text-ink-muted opacity-0">
          Tell me about the project
        </p>

        <p role="status" className="text-body text-ink">
          {state.success ? "Your request is sent. I'll reply by email within one business day." : null}
        </p>

        {!state.success ? (
          <>
            {state.sendError ? (
              <p role="alert" className="w-full max-w-field text-body text-danger">
                Your request didn&apos;t go through. Try sending it again, or write to vital24@gmail.com
              </p>
            ) : null}

            {errorEntries.length > 0 ? (
              <div
                ref={summaryRef}
                tabIndex={-1}
                className="flex w-full max-w-field flex-col gap-2 rounded-control border border-danger p-4"
              >
                <h3 className="text-body font-semibold text-danger">There&apos;s a problem</h3>
                <ul className="flex flex-col gap-1">
                  {errorEntries.map(([field, text]) => (
                    <li key={field}>
                      <a href={`#${field}`} className="text-body text-accent underline underline-offset-4">
                        {text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <form action={formAction} noValidate className="flex w-full max-w-field flex-col gap-6">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="topic-reference">Do not fill in this field</label>
                <input type="text" id="topic-reference" name="topic-reference" tabIndex={-1} autoComplete="off" />
              </div>

              <div data-reveal="items" className="flex flex-col gap-6">
                <div className="translate-y-4 opacity-0">
                  <FormField
                    label={fieldLabels.name}
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    defaultValue={state.values.name}
                    error={Boolean(state.errors.name)}
                    errorText={state.errors.name}
                  />
                </div>

                <div className="translate-y-4 opacity-0">
                  <FormField
                    label={fieldLabels.email}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    defaultValue={state.values.email}
                    error={Boolean(state.errors.email)}
                    errorText={state.errors.email}
                  />
                </div>

                <div className="translate-y-4 opacity-0">
                  <FormField
                    label={fieldLabels.message}
                    id="message"
                    name="message"
                    multiline
                    defaultValue={state.values.message}
                    error={Boolean(state.errors.message)}
                    errorText={state.errors.message}
                    hint="Up to 1000 characters"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  type="submit"
                  disabled={pending}
                  data-reveal="buttons"
                  className="translate-y-4 self-start opacity-0"
                >
                  {pending ? "Sending your request…" : "Send your request"}
                </Button>
                <p data-reveal="text" className="translate-y-4 text-caption text-ink-muted opacity-0">
                  I respond within one business day
                </p>
              </div>
            </form>
          </>
        ) : null}

        {showContactsPageLink ? (
          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            Other ways of communication — on the{" "}
            <Link
              href="/contact"
              className="text-accent underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              &ldquo;Contacts&rdquo; page
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
