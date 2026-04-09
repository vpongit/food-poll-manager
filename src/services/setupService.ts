import { SharePointService } from "./sharePointService";
import { LIST_NAMES } from "../config/constants";

type ColumnDefinition = {
  name: string;
  text?: { allowMultipleLines?: boolean; maxLength?: number };
  number?: { decimalPlaces?: number };
  boolean?: Record<string, never>;
  dateTime?: Record<string, never>;
};

const jobColumns: ColumnDefinition[] = [
  { name: "Description", text: { allowMultipleLines: true, maxLength: 1000 } },
  { name: "TeamId", text: { maxLength: 255 } },
  { name: "ChannelId", text: { maxLength: 255 } },
  { name: "ChannelName", text: { maxLength: 255 } },
  { name: "PostTime", text: { maxLength: 10 } },
  { name: "CutoffTime", text: { maxLength: 10 } },
  { name: "VendorSendTime", text: { maxLength: 10 } },
  { name: "Recurrence", text: { maxLength: 20 } },
  { name: "ActiveDays", text: { maxLength: 50 } },
  { name: "Status", text: { maxLength: 20 } },
  { name: "ForwardMethod", text: { maxLength: 20 } },
  { name: "ForwardRecipient", text: { maxLength: 255 } },
  { name: "EnableInvoice", boolean: {} },
  { name: "PostMessage", text: { allowMultipleLines: true, maxLength: 2000 } },
];

const jobItemColumns: ColumnDefinition[] = [
  { name: "JobId", text: { maxLength: 255 } },
  { name: "Price", number: { decimalPlaces: 2 } },
  { name: "SortOrder", number: { decimalPlaces: 0 } },
  { name: "IsActive", boolean: {} },
];

const responseColumns: ColumnDefinition[] = [
  { name: "JobId", text: { maxLength: 255 } },
  { name: "RunDate", text: { maxLength: 10 } },
  { name: "UserId", text: { maxLength: 255 } },
  { name: "UserName", text: { maxLength: 255 } },
  { name: "UserEmail", text: { maxLength: 255 } },
  { name: "ItemName", text: { maxLength: 255 } },
  { name: "ItemPrice", number: { decimalPlaces: 2 } },
  { name: "RespondedAt", dateTime: {} },
];

const settingsColumns: ColumnDefinition[] = [
  { name: "Value", text: { allowMultipleLines: true, maxLength: 5000 } },
];

const invoiceColumns: ColumnDefinition[] = [
  { name: "JobId", text: { maxLength: 255 } },
  { name: "Month", text: { maxLength: 7 } },
  { name: "ItemName", text: { maxLength: 255 } },
  { name: "VendorQuantity", number: { decimalPlaces: 0 } },
  { name: "VendorAmount", number: { decimalPlaces: 2 } },
  { name: "OurQuantity", number: { decimalPlaces: 0 } },
  { name: "OurAmount", number: { decimalPlaces: 2 } },
  { name: "Status", text: { maxLength: 20 } },
  { name: "EnteredAt", dateTime: {} },
];

export class SetupService {
  private sp: SharePointService;
  private siteId: string;

  constructor(sp: SharePointService, siteId: string) {
    this.sp = sp;
    this.siteId = siteId;
  }

  async isSetupComplete(): Promise<boolean> {
    const settingsList = await this.sp.getListByName(
      this.siteId,
      LIST_NAMES.SETTINGS
    );
    if (!settingsList) return false;

    const items = await this.sp.getListItems(
      this.siteId,
      settingsList.id,
      "fields/Title eq 'setup_complete'"
    );
    if (items.length === 0) return false;

    const item = items[0] as { fields: { Value: string } };
    return item.fields.Value === "true";
  }

  async createAllLists(onProgress: (step: string) => void): Promise<void> {
    const listsToCreate = [
      { name: LIST_NAMES.JOBS, columns: jobColumns },
      { name: LIST_NAMES.JOB_ITEMS, columns: jobItemColumns },
      { name: LIST_NAMES.RESPONSES, columns: responseColumns },
      { name: LIST_NAMES.SETTINGS, columns: settingsColumns },
      { name: LIST_NAMES.INVOICE_ENTRIES, columns: invoiceColumns },
    ];

    for (const list of listsToCreate) {
      onProgress(`Creating ${list.name}...`);
      const existing = await this.sp.getListByName(this.siteId, list.name);
      if (!existing) {
        await this.sp.createList(this.siteId, list.name, list.columns);
      }
    }

    onProgress("Writing initial settings...");
    const settingsList = await this.sp.getListByName(
      this.siteId,
      LIST_NAMES.SETTINGS
    );
    if (settingsList) {
      await this.sp.createItem(this.siteId, settingsList.id, {
        Title: "setup_complete",
        Value: "true",
      });
    }
  }
}
