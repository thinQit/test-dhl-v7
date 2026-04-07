import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

type ContactNotificationPayload = {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  intent: string;
  shippingFrequency?: string;
  avgWeight?: string;
  lanes?: string;
  message: string;
};

async function sendContactNotification(payload: ContactNotificationPayload): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    console.info("CONTACT_WEBHOOK_URL is not set. Contact submission logged only.", payload);
    return;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CONTACT_WEBHOOK_BEARER_TOKEN
        ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_BEARER_TOKEN}` }
        : {}),
    },
    body: JSON.stringify({
      source: "dhl-express-logistics-site",
      submittedAt: new Date().toISOString(),
      ...payload,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Webhook failed (${response.status}): ${errorText}`);
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request payload",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const data = parsed.data;

    await sendContactNotification({
      fullName: data.fullName,
      company: data.company,
      email: data.email,
      phone: data.phone || undefined,
      intent: data.intent,
      shippingFrequency: data.shippingFrequency || undefined,
      avgWeight: data.avgWeight || undefined,
      lanes: data.lanes || undefined,
      message: data.message,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Your message has been received. Our team will contact you shortly.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your request right now. Please try again later.",
      },
      { status: 500 },
    );
  }
}
