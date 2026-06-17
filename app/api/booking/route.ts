import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const endpoint =
      process.env.BOOKINGS_API_URL ??
      "https://bookings.strawburystays.com/api/bookings";

    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });

      if (upstream.ok) {
        const data = await upstream.json().catch(() => ({}));
        return NextResponse.json({
          success: true,
          redirectUrl: data.redirectUrl ?? payload.propertyLink,
          upstream: true,
        });
      }
    } catch {
      return NextResponse.json({
        success: true,
        redirectUrl: payload.propertyLink,
        upstream: false,
      });
    }

    return NextResponse.json({
      success: true,
      redirectUrl: payload.propertyLink,
      upstream: false,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to create booking request" },
      { status: 500 }
    );
  }
}
