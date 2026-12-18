import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { track } from "@/lib/tracking";
import { FieldSelect } from "@/components/site/FieldSelect";

export const OPEN_ROLES = [
  "Reformer Pilates instructor",
  "Mat Pilates instructor",
  "Esthetician",
  "Front desk coordinator",
  "Studio manager",
  "Social and content coordinator",
  "Other",
];

export function CareersForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: OPEN_ROLES[0],
    experience: "",
  });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      let resume_uri = "";
      if (file) {
        const upload = await base44.integrations.Core.UploadPrivateFile({ file });
        resume_uri = upload.file_uri;
      }
      await base44.entities.JobApplication.create({ ...form, resume_uri });
      track("application_submit", { service: form.role, source_page: "careers" });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("That did not send. Please try again, or email us your resume.");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-border bg-card p-7">
        <p className="eyebrow text-rose">Application received</p>
        <p className="mt-3 font-display text-2xl uppercase tracking-[0.08em]">
          Thank you
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          We read every application. If your experience fits the {form.role.toLowerCase()}{" "}
          role, we will be in touch to set up a conversation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="careers-name">
            Name
          </label>
          <input
            id="careers-name"
            className="field"
            value={form.name}
            onChange={set("name")}
            required
            autoComplete="name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="careers-email">
            Email
          </label>
          <input
            id="careers-email"
            type="email"
            className="field"
            value={form.email}
            onChange={set("email")}
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="careers-phone">
            Phone
          </label>
          <input
            id="careers-phone"
            type="tel"
            className="field"
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="careers-role">
            Role
          </label>
          <FieldSelect
            id="careers-role"
            value={form.role}
            onValueChange={(value) => setForm({ ...form, role: value })}
            options={OPEN_ROLES}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="careers-experience">
            Experience
          </label>
          <textarea
            id="careers-experience"
            className="field min-h-[140px]"
            value={form.experience}
            onChange={set("experience")}
            required
            placeholder="Certifications, studios you have worked in, classes you teach."
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="careers-resume">
            Resume (optional, PDF or Word)
          </label>
          <input
            id="careers-resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
            className="block w-full text-sm text-foreground/60 file:mr-4 file:border file:border-border file:bg-secondary file:px-4 file:py-2.5 file:font-mono file:text-[0.6rem] file:uppercase file:tracking-[0.2em] file:text-foreground"
          />
          <p className="mt-2 text-xs text-foreground/45">
            Your resume is stored privately (only the studio team can open it).
          </p>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn-solid mt-6 w-full sm:w-auto"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}