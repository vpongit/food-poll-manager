export interface IJob {
  id: string;
  name: string;
  description?: string;
  teamId: string;
  channelId: string;
  channelName: string;
  postTime: string;       // "HH:MM"
  cutoffTime: string;     // "HH:MM"
  vendorSendTime: string; // "HH:MM"
  recurrence: "daily" | "weekly" | "one-time";
  activeDays: string;     // "0,1,2,3,4" (Mon=0, Sun=6)
  status: "active" | "paused" | "scheduled";
  forwardMethod: "whatsapp" | "teams" | "email" | "none";
  forwardRecipient: string;
  enableInvoice: boolean;
  postMessage?: string;
  createdDate?: string;
}
