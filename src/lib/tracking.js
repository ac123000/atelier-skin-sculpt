import { base44 } from "@/api/base44Client";

// Fire-and-forget site event logging. Never blocks or breaks a user action.
export function track(eventName, properties = {}) {
  try {
    base44.entities.AtelierEvent.create({
      event_name: eventName,
      house: properties.house || "",
      service: properties.service || "",
      method: properties.method || "",
      source_page: properties.source_page || "",
      meta: properties.meta || "",
    }).catch(() => {});
  } catch {
    // ignore
  }
}