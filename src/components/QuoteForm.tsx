"use client";

import { useState, type FormEvent } from "react";
import { JOB_TYPES, PHONE, PHONE_LINK, SHOW_OFFERS_BOX, SNOW_NEEDS } from "@/content";

// The CRM saves the request and emails the office. It answers success only after saving.
const LEADS_URL = process.env.NEXT_PUBLIC_LEADS_URL ?? "https://crm.allinonehomepro.com/api/leads";
const TIMEOUT_MS = 20_000;

type Status = "idle" | "sending" | "sent";

/** With `snow`, the form asks for a snow contract instead of a one-time job. */
export default function QuoteForm({ snow = false }: { snow?: boolean }) {
  const [property, setProperty] = useState("Home");
  const [jobs, setJobs] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const toggleJob = (job: string) =>
    setJobs((current) => (current.includes(job) ? current.filter((j) => j !== job) : [...current, job]));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const [firstName, ...rest] = text("name").split(/\s+/);
    const description = text("description");

    if (!firstName) return setError("Please add your name.");
    if (text("phone").replace(/\D/g, "").length < 10) {
      return setError("Please check your phone number. It needs an area code and 7 digits.");
    }
    const offersConsent = data.get("offersConsent") === "on";
    if (offersConsent && !/^\S+@\S+\.\S+$/.test(text("email"))) {
      return setError("Please add your email address so we can send you offers, or uncheck the offers box.");
    }
    if (jobs.length === 0 && !description) {
      return setError(`Please pick what you need, or tell us about the ${snow ? "property" : "job"}.`);
    }

    setError("");
    setStatus("sending");
    try {
      const response = await fetch(LEADS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(" "),
          phone: text("phone"),
          email: text("email"),
          address: text("address"),
          services: snow ? ["Snow removal"] : jobs,
          description: snow
            ? [`Snow contract request. Property: ${property}. Needs: ${jobs.join(", ") || "not picked"}.`, description]
                .filter(Boolean)
                .join("\n")
            : description,
          smsConsent: data.get("smsConsent") === "on",
          offersConsent,
          hp_x7: text("hp_x7"),
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.error ?? `HTTP ${response.status}`);
      setStatus("sent");
    } catch (cause) {
      console.error("Quote request was not saved:", cause);
      setStatus("idle");
      setError(`Your request did not go through. Please try again, or call or text us at ${PHONE}.`);
    }
  }

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <h3>Thanks. We got your request.</h3>
        <p>
          We will call you to set up a time to look at {snow ? "the property" : "the job"}. If you need us sooner, call{" "}
          <a href={PHONE_LINK}>{PHONE}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      {snow && (
        <fieldset>
          <legend>What kind of property is it?</legend>
          <div className="chips">
            {["Home", "Business"].map((kind) => (
              <button key={kind} type="button" aria-pressed={property === kind} onClick={() => setProperty(kind)}>
                {kind}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>What do you need?</legend>
        <div className="chips">
          {(snow ? SNOW_NEEDS : JOB_TYPES).map((job) => (
            <button key={job} type="button" aria-pressed={jobs.includes(job)} onClick={() => toggleJob(job)}>
              {job}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="fields">
        <div>
          <label htmlFor="q-name">Your name</label>
          <input id="q-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="q-phone">Phone number</label>
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div>
          <label htmlFor="q-email">Email (optional)</label>
          <input id="q-email" name="email" type="email" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="q-address">{snow ? "Address of the property" : "Address or town"}</label>
          <input id="q-address" name="address" type="text" autoComplete="street-address" />
        </div>
      </div>

      <div>
        <label htmlFor="q-description">{snow ? "Anything we should know? (optional)" : "What's the job?"}</label>
        <textarea id="q-description" name="description" rows={4} />
      </div>

      {/* Spam trap: people never see this, bots fill it in. */}
      <div className="trap" aria-hidden="true">
        <label htmlFor="hp_x7">Leave this empty</label>
        <input id="hp_x7" name="hp_x7" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="consent" htmlFor="q-sms">
        <input id="q-sms" name="smsConsent" type="checkbox" />
        <span>
          It&apos;s OK to text me about this request, estimates and invoices. Message and data rates may apply. Reply
          STOP to end texts.
        </span>
      </label>

      {/* The CRM saves this wording with the yes, so change it in both places. */}
      {SHOW_OFFERS_BOX && (
        <label className="consent" htmlFor="q-offers">
          <input id="q-offers" name="offersConsent" type="checkbox" />
          <span>
            Email me seasonal offers, like fall cleanup and spring discounts. I can unsubscribe at any time.
          </span>
        </label>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button className="button submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send my request"}
      </button>
    </form>
  );
}
