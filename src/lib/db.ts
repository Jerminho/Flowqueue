import { Clinic } from "@/types";

export const clinics: Clinic[] = [];

export function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function createClinic(data: Omit<Clinic, "id" | "slug" | "createdAt">) {
  const clinic: Clinic = {
    id: crypto.randomUUID(),
    slug: createSlug(data.name),
    createdAt: new Date(),
    ...data,
  };

  clinics.push(clinic);

  return clinic;
}