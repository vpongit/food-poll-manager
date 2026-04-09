export const LIST_NAMES = {
  JOBS: "JAP_Jobs",
  JOB_ITEMS: "JAP_JobItems",
  RESPONSES: "JAP_Responses",
  SETTINGS: "JAP_Settings",
  INVOICE_ENTRIES: "JAP_InvoiceEntries",
} as const;

export const JOB_STATUS = {
  ACTIVE: "active",
  PAUSED: "paused",
  SCHEDULED: "scheduled",
} as const;

export const FORWARD_METHOD = {
  WHATSAPP: "whatsapp",
  TEAMS: "teams",
  EMAIL: "email",
  NONE: "none",
} as const;

export const RECURRENCE = {
  DAILY: "daily",
  WEEKLY: "weekly",
  ONE_TIME: "one-time",
} as const;

// Max buttons before switching to dropdown (Teams limit)
export const MAX_BUTTON_ITEMS = 6;

export const APP_NAME = "Food Poll Manager";
