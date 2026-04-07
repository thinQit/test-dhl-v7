import { NextResponse } from "next/server";
import { trackingSchema } from "@/lib/validators";

type TrackingEvent = {
  label: string;
  location: string;
  timestamp: string;
};

type TrackingException = {
  code: string;
  message: string;
};

type TrackingData = {
  status: string;
  estimatedDelivery: string;
  timeline: TrackingEvent[];
  exceptions: TrackingException[];
};

const mockTrackingMap: Record<string, TrackingData> = {
  JD014600006281234567: {
    status: "In transit",
    estimatedDelivery: "Tomorrow by end of day",
    timeline: [
      {
        label: "Shipment information received",
        location: "Cincinnati, OH",
        timestamp: "2026-04-06 09:14",
      },
      {
        label: "Picked up",
        location: "Cincinnati, OH",
        timestamp: "2026-04-06 14:02",
      },
      {
        label: "Departed facility",
        location: "Cincinnati, OH",
        timestamp: "2026-04-06 20:41",
      },
      {
        label: "Arrived at destination facility",
        location: "London, UK",
        timestamp: "2026-04-07 07:18",
      },
    ],
    exceptions: [],
  },
  JD014600006289876543: {
    status: "Exception",
    estimatedDelivery: "Pending update",
    timeline: [
      {
        label: "Shipment information received",
        location: "Cincinnati, OH",
        timestamp: "2026-04-05 10:08",
      },
      {
        label: "Picked up",
        location: "Cincinnati, OH",
        timestamp: "2026-04-05 15:27",
      },
      {
        label: "Arrived at customs facility",
        location: "Frankfurt, DE",
        timestamp: "2026-04-06 05:42",
      },
    ],
    exceptions: [
      {
        code: "CUSTOMS_DOC_REQUIRED",
        message: "Additional customs documentation required for clearance.",
      },
    ],
  },
};

function buildDefaultTracking(trackingNumber: string): TrackingData {
  return {
    status: "In transit",
    estimatedDelivery: "Estimated in 1–3 business days",
    timeline: [
      {
        label: "Shipment information received",
        location: "Origin facility",
        timestamp: new Date().toISOString(),
      },
      {
        label: `Tracking lookup created for ${trackingNumber}`,
        location: "Network",
        timestamp: new Date().toISOString(),
      },
    ],
    exceptions: [],
  };
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = trackingSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid tracking request",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const { trackingNumber } = parsed.data;
    const data = mockTrackingMap[trackingNumber] ?? buildDefaultTracking(trackingNumber);

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (error) {
    console.error("POST /api/track error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process tracking request right now. Please try again later.",
      },
      { status: 500 },
    );
  }
}
