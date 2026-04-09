export interface IJobItem {
  id: string;
  name: string;      // "Title" in SharePoint
  jobId: string;
  price: number;
  sortOrder: number;
  isActive: boolean;
}
