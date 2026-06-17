import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, company, phone, message } = await request.json();

    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      console.warn("RESEND_API_KEY not set. Skipping email send.");
      return NextResponse.json({ success: true, warning: "Email not sent – API key missing." });
    }

    const { Resend } = await import("resend");
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: "Strawbury Stays <onboarding@resend.dev>",
      to: "hello@strawburystays.com",
      subject: `New enquiry from ${name}${company ? ` at ${company}` : ""}`,
      replyTo: email,
      html: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "N/A"}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}