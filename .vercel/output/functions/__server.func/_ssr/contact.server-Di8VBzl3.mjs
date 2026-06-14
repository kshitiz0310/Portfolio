import { n as nodemailer } from "../_libs/nodemailer.mjs";
import process from "node:process";
import { s as site } from "./site.config-Q1T5FV1h.mjs";
import "events";
import "url";
import "fs";
import "http";
import "https";
import "zlib";
import "net";
import "dns";
import "os";
import "path";
import "tls";
import "child_process";
import "../_libs/react.mjs";
import "util";
import "stream";
import "crypto";
function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV,
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    contactReceiverEmail: process.env.CONTACT_RECEIVER_EMAIL
  };
}
async function sendEmailInternal(data) {
  const config = getServerConfig();
  const { name, email, subject, message } = data;
  const host = config.smtpHost;
  const port = config.smtpPort ? parseInt(config.smtpPort, 10) : 587;
  const user = config.smtpUser;
  const pass = config.smtpPass;
  const receiver = config.contactReceiverEmail || site.email;
  if (!host || !user || !pass) {
    console.warn("⚠️ SMTP settings are not configured. Simulated sending email:");
    console.log(`From: ${name} <${email}>`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);
    return { success: true, simulated: true };
  }
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    // true for 465, false for other ports
    auth: {
      user,
      pass
    }
  });
  await transporter.sendMail({
    from: `"${name}" <${user}>`,
    // Use SMTP authenticated user in "from" to avoid domain mismatches/spam, but label it with sender's name
    replyTo: email,
    // replies will go to the visitor's email
    to: receiver,
    subject: `[Portfolio Contact] ${subject}`,
    text: `You received a new message from your portfolio contact form.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px; background-color: #ffffff; color: #333333;">
        <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px;">New Portfolio Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #c9a84c;">${email}</a></p>
        <p><strong>Subject:</strong> ${subject}</p>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #c9a84c; margin-top: 15px; font-style: italic; white-space: pre-wrap; color: #333333;">
          ${message.replace(/\n/g, "<br>")}
        </div>
        <hr style="border: 0; border-top: 1px solid #eeeeee; margin: 20px 0;" />
        <p style="font-size: 11px; color: #888;">This email was sent from your portfolio contact form.</p>
      </div>
    `
  });
  try {
    await transporter.sendMail({
      from: `"${site.name}" <${user}>`,
      to: email,
      subject: `Thank you for contacting me!`,
      text: `Hi ${name},

Thank you for reaching out through my portfolio website! I have received your message and will review it shortly. I'll get back to you as soon as possible.

Best regards,
${site.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px; background-color: #ffffff; color: #333333;">
          <h2 style="color: #c9a84c; border-bottom: 2px solid #c9a84c; padding-bottom: 10px;">Hello ${name},</h2>
          <p>Thank you for reaching out through my portfolio website!</p>
          <p>I have received your message regarding <strong>"${subject}"</strong> and will review it shortly. I'll get back to you as soon as possible.</p>
          <br/>
          <p>Best regards,</p>
          <p><strong>${site.name}</strong></p>
          <hr style="border: 0; border-top: 1px solid #eeeeee; margin: 20px 0;" />
          <p style="font-size: 11px; color: #888;">This is an automated reply to confirm receipt of your message.</p>
        </div>
      `
    });
  } catch (autoReplyErr) {
    console.error("Failed to send auto-reply email:", autoReplyErr);
  }
  return { success: true };
}
export {
  sendEmailInternal
};
