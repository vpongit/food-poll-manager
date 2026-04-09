export interface IInvoiceEntry {
  id: string;
  jobId: string;
  month: string;         // "YYYY-MM"
  itemName: string;
  vendorQuantity: number;
  vendorAmount: number;
  ourQuantity: number;
  ourAmount: number;
  status: "match" | "mismatch";
  enteredAt: string;
}
