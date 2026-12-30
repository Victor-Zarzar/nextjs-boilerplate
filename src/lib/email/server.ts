import nodemailer from "nodemailer";
import { env } from "@/env/server";
import type { SendEmailOptions } from "@/types/email/email";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_EMAIL,
    pass: env.SMTP_PASSWORD,
  },
});

export async function sendEmail({
  to,
  subject,
  text,
  html,
  replyTo,
  headers,
}: SendEmailOptions) {
  return transporter.sendMail({
    from: env.SMTP_EMAIL,
    to,
    subject,
    text,
    html,
    replyTo,
    headers,
  });
}
