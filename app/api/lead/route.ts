import { NextResponse } from "next/server";

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const { email, name, source, teamSize, duration } = await request.json();

    if (!email || !String(email).includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      return NextResponse.json({ success: true, warning: "Email not sent" });
    }

    const { Resend } = await import("resend");
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: "Strawbury Stays <onboarding@resend.dev>",
      to: "hello@strawburystays.com",
      subject: `Priority lead: ${escapeHtml(source || "Website offer")}`,
      replyTo: email,
      html: `
        <h2>New Priority Lead</h2>
        <p><strong>Name:</strong> ${escapeHtml(name || "N/A")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Source:</strong> ${escapeHtml(source || "Website")}</p>
        <p><strong>Team size:</strong> ${escapeHtml(teamSize || "N/A")}</p>
        <p><strong>Duration:</strong> ${escapeHtml(duration || "N/A")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to capture lead" },
      { status: 500 }
    );
  }
}
