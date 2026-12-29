import { SERVICES as ALL_SERVICES } from "@/data/worldbuilding";

export const SERVICES = ALL_SERVICES.map((s) => ({
  slug: s.slug,
  name: s.name,
}));

export const SITE_NAME_TAGLINE = "From the first click to the daily clock-in.";
