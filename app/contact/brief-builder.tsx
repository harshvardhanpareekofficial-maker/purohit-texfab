"use client";

import { FormEvent, useState } from "react";

export function BriefBuilder() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function buildBrief(form: HTMLFormElement) {
    const data = new FormData(form);
    return [
      "PUROHIT TEXFAB — FABRIC INQUIRY",
      "",
      `Name / company: ${data.get("name") || "Not provided"}`,
      `Preferred contact: ${data.get("contact") || "Not provided"}`,
      `Application: ${data.get("application") || "Not specified"}`,
      `Composition: ${data.get("composition") || "Not specified"}`,
      `Target weight / GSM: ${data.get("weight") || "Not specified"}`,
      `Width: ${data.get("width") || "Not specified"}`,
      `Quantity: ${data.get("quantity") || "Not specified"}`,
      `Timeline: ${data.get("timeline") || "Not specified"}`,
      "",
      "Notes:",
      `${data.get("notes") || "None"}`,
    ].join("\n");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const brief = buildBrief(event.currentTarget);
    setMessage(brief);
    setStatus("Your brief is ready. Copy or download it below.");
  }

  async function copyBrief() {
    if (!message) return;
    await navigator.clipboard.writeText(message);
    setStatus("Copied. You can now paste the brief into email or WhatsApp.");
  }

  function downloadBrief() {
    if (!message) return;
    const blob = new Blob([message], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "purohit-texfab-inquiry.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus("Brief downloaded.");
  }

  return (
    <form className="brief-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Your name / company
          <input name="name" placeholder="e.g. Arjun Textiles" required />
        </label>
        <label>
          Your email or phone
          <input name="contact" placeholder="How should the team reach you?" required />
        </label>
      </div>
      <div className="form-row form-row-three">
        <label>
          End application
          <select name="application" defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Shirting</option>
            <option>Bottom weight</option>
            <option>Uniform / workwear</option>
            <option>Home textile</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Composition
          <input name="composition" placeholder="e.g. 100% cotton" />
        </label>
        <label>
          Target GSM
          <input name="weight" placeholder="e.g. 120 GSM" />
        </label>
      </div>
      <div className="form-row form-row-three">
        <label>
          Fabric width
          <input name="width" placeholder="e.g. 58 inches" />
        </label>
        <label>
          Required quantity
          <input name="quantity" placeholder="e.g. 5,000 metres" />
        </label>
        <label>
          Timeline
          <input name="timeline" placeholder="e.g. September 2026" />
        </label>
      </div>
      <label>
        Construction, finish, colour, reference, or other notes
        <textarea name="notes" rows={5} placeholder="Tell us what the fabric needs to achieve." />
      </label>
      <button className="button button-accent" type="submit">Build my inquiry brief <span>↗</span></button>

      {message && (
        <div className="brief-output" aria-live="polite">
          <p>{status}</p>
          <pre>{message}</pre>
          <div>
            <button type="button" className="button button-dark" onClick={copyBrief}>Copy brief</button>
            <button type="button" className="button button-ghost" onClick={downloadBrief}>Download .txt</button>
          </div>
        </div>
      )}
    </form>
  );
}
