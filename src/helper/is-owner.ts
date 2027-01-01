import { env } from "@/env/server";

export const isOwnerEmail = (email: string) =>
  email.toLowerCase() === env.ADMIN_EMAIL.toLowerCase();
