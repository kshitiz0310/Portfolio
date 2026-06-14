/**
 * EmailJS configuration.
 *
 * Setup:
 *  1. Create an account at https://www.emailjs.com
 *  2. Add an email service (Gmail, Outlook, etc.) — note the SERVICE_ID
 *  3. Create an email template with variables: {{from_name}}, {{from_email}},
 *     {{subject}}, {{message}} — note the TEMPLATE_ID
 *  4. Copy your PUBLIC_KEY from Account → API Keys
 *  5. Paste them below (or move to env vars and read via import.meta.env)
 */
export const emailjsConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};
