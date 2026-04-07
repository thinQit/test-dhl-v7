export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface ApiResponse<T = unknown> {
  ok: boolean;
  message?: string;
  data?: T;
}

export interface ContactPayload {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  intent: string;
  shippingFrequency?: string;
  avgWeight?: string;
  lanes?: string;
  message: string;
}

export interface TrackingTimelineItem {
  label: string;
  location: string;
  timestamp: string;
}

export interface TrackingException {
  code: string;
  message: string;
}

export interface TrackingResult {
  status: string;
  estimatedDelivery: string;
  timeline: TrackingTimelineItem[];
  exceptions: TrackingException[];
}
