"use server";

import { redirect } from "next/navigation";
import { createClinic } from "@/lib/db";

export async function registerClinic(formData: FormData) {
  const name = String(formData.get("name"));
  const ownerFirstName = String(formData.get("ownerFirstName"));
  const ownerLastName = String(formData.get("ownerLastName"));
  const email = String(formData.get("email"));
  const phone = String(formData.get("phone"));

  const clinic = createClinic({
    name,
    ownerFirstName,
    ownerLastName,
    email,
    phone,
  });

  redirect(`/dashboard/${clinic.slug}`);
}