export type ToneName =
  | "good"
  | "warn"
  | "bad"
  | "info"
  | "teal"
  | "neutral"
  | "purple"
  | "indigo"
  | "pink"
  | "cyan"
  | "lime";

/** [background, foreground] for each status tone. */
export const TONES: Record<ToneName, [string, string]> = {
  good: ["rgb(229,248,239)", "rgb(20,130,85)"],
  warn: ["rgb(255,243,224)", "rgb(190,92,10)"],
  bad: ["rgb(254,231,229)", "rgb(200,45,35)"],
  info: ["rgb(230,241,255)", "rgb(0,95,200)"],
  teal: ["rgb(222,246,247)", "rgb(0,105,115)"],
  neutral: ["rgb(240,243,247)", "rgb(80,95,120)"],
  purple: ["rgb(240,234,255)", "rgb(110,70,200)"],
  indigo: ["rgb(232,236,255)", "rgb(60,80,200)"],
  pink: ["rgb(253,232,243)", "rgb(180,40,120)"],
  cyan: ["rgb(222,244,250)", "rgb(0,115,150)"],
  lime: ["rgb(236,248,224)", "rgb(70,130,20)"],
};

/** Status label -> tone, as used across the Artifact. Unknown labels fall back to `neutral`. */
export const STATUS_TONE: Record<string, ToneName> = {
  "Carrier capacity confirmed": "teal",
  Won: "good",
  Confirmed: "good",
  Delivered: "good",
  Paid: "good",
  Active: "good",
  Approved: "good",
  On: "good",
  "On track": "good",
  Actioned: "good",
  Extracted: "teal",
  Quoted: "teal",
  "In review": "warn",
  Negotiating: "warn",
  "SI pending": "warn",
  "VGM pending": "warn",
  "At risk": "warn",
  Expiring: "warn",
  "Needs review": "warn",
  Pending: "info",
  "Pending KYC": "warn",
  Paused: "warn",
  Medium: "warn",
  Lost: "bad",
  Expired: "bad",
  Delayed: "bad",
  Overdue: "bad",
  Disputed: "bad",
  Cancelled: "bad",
  Missing: "bad",
  Rejected: "bad",
  Rolled: "bad",
  "On hold": "bad",
  High: "bad",
  New: "info",
  "Awaiting rates": "warn",
  "Rates received": "cyan",
  "Under negotiation": "pink",
  "Awaiting approval": "purple",
  Booked: "good",
  "Pending request": "info",
  "Carrier booking pending": "warn",
  "Update request": "purple",
  "Customer response pending": "pink",
  "Awaiting cargo": "neutral",
  "Cargo received": "info",
  Finalized: "purple",
  "Delivered to terminal": "indigo",
  Departed: "cyan",
  "At destination terminal": "teal",
  "Arrived at dest warehouse": "lime",
  "Destination clearance pending": "warn",
  "Out for delivery": "teal",
  Planned: "neutral",
  "Buildup completed": "teal",
  "Ready for departure": "good",
  "Received at destination": "info",
  Completed: "good",
  Sent: "indigo",
  Requested: "info",
  "Rates requested": "info",
  "Pending rates": "warn",
  "Pending booking": "warn",
  Draft: "neutral",
  Off: "neutral",
  Low: "neutral",
  Planning: "neutral",
  "Carrier Booking Pending": "warn",
  "Partially Allocated": "cyan",
  "Fully Allocated": "teal",
  "Ready to Finalize": "indigo",
  Created: "neutral",
  "Awaiting Cargo": "warn",
  "Cargo Received": "cyan",
  "Docs In Progress": "purple",
  "Ready for Carriage": "teal",
  "In Transit": "indigo",
  Arrived: "lime",
  Closed: "neutral",
  "Price updated": "good",
  "Consol pending": "cyan",
  "Pending rate": "warn",
  "Pending capacity": "warn",
  "Awaiting carrier capacity": "purple",
  "Awaiting customer approval": "purple",
};

export const AVATAR_COLORS = [
  "rgb(0,110,125)",
  "rgb(0,62,95)",
  "rgb(51,75,117)",
  "rgb(24,150,100)",
  "rgb(122,92,230)",
  "rgb(214,82,40)",
  "rgb(0,117,255)",
  "rgb(176,120,20)",
];

export function toneForStatus(status: string): ToneName {
  return STATUS_TONE[status] ?? "neutral";
}
