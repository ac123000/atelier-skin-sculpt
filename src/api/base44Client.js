// Standalone replacement for the old Base44 backend.
// - Content lists return nothing, so pages use the built-in content in src/lib/defaults.js.
// - Form submissions open a pre-filled email to the studio, so nothing is silently lost.
import { STUDIO } from "@/lib/site";

const FORM_SUBJECTS = {
  ContactMessage: "Website contact message",
  WaitlistSignup: "Website waitlist signup",
  JobApplication: "Website job application",
  PackReservation: "Website pack reservation",
};

function openEmail(entity, data) {
  if (typeof window === "undefined") return;
  const body = Object.entries(data)
    .filter(([, v]) => v !== "" && v != null)
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
    .join("\n");
  const href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(FORM_SUBJECTS[entity])}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

function makeEntity(name) {
  return {
    list: async () => [],
    filter: async () => [],
    get: async () => null,
    create: async (data) => {
      if (FORM_SUBJECTS[name]) openEmail(name, data);
      return { id: String(Date.now()), ...data };
    },
    update: async () => ({}),
    delete: async () => ({}),
  };
}

export const base44 = {
  entities: new Proxy({}, { get: (_, name) => makeEntity(String(name)) }),
  integrations: {
    Core: {
      // Resumes can't be uploaded without a backend; the email asks for one to be attached.
      UploadPrivateFile: async ({ file }) => ({ file_uri: file ? `(please attach: ${file.name})` : "" }),
    },
  },
};
