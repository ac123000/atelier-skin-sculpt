import { useEffect, useState } from "react";
import { generateSessions } from "@/lib/classSchedule";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import {
  DEFAULT_PROMO,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TEAM,
  DEFAULT_TESTIMONIALS,
} from "@/lib/defaults";

const rowsOf = (result) => (Array.isArray(result) ? result : (result?.items ?? []));

export function useServices() {
  const { data } = useQuery({
    queryKey: ["services"],
    retry: false,
    queryFn: async () =>
      rowsOf(await base44.entities.Service.list({ sort: "sort_order", limit: 200 })).filter(
        (item) => item.active !== false
      ),
  });
  return data && data.length ? data : DEFAULT_SERVICES;
}

export function useTestimonials() {
  const { data } = useQuery({
    queryKey: ["testimonials"],
    retry: false,
    queryFn: async () =>
      rowsOf(
        await base44.entities.Testimonial.list({ sort: "sort_order", limit: 100 })
      ).filter((item) => item.published !== false),
  });
  return data && data.length ? data : DEFAULT_TESTIMONIALS;
}

export function useTeam() {
  const { data } = useQuery({
    queryKey: ["team"],
    retry: false,
    queryFn: async () =>
      rowsOf(await base44.entities.TeamMember.list({ sort: "sort_order", limit: 50 })),
  });
  return data && data.length ? data : DEFAULT_TEAM;
}

export function usePromo() {
  const { data } = useQuery({
    queryKey: ["promo"],
    retry: false,
    queryFn: async () =>
      rowsOf(await base44.entities.Promo.list({ sort: "-created_date", limit: 20 })),
  });
  const active = (data || []).filter((item) => item.active !== false);
  if (!data) return DEFAULT_PROMO;
  return active[0] || null;
}

export function useClassSessions() {
  // Built in the browser so "today" is always the visitor's today (pages are pre-rendered at build time).
  const [sessions, setSessions] = useState([]);
  useEffect(() => setSessions(generateSessions()), []);
  return sessions;
}

export function useSettings() {
  const { data } = useQuery({
    queryKey: ["site-settings"],
    retry: false,
    queryFn: async () =>
      rowsOf(await base44.entities.SiteSetting.list({ sort: "-created_date", limit: 5 })),
  });
  return { ...DEFAULT_SETTINGS, ...(data && data[0] ? data[0] : {}) };
}