export interface IResponse {
  id: string;
  uniqueKey: string;   // "Title" = jobId_date_userId
  jobId: string;
  runDate: string;     // "YYYY-MM-DD"
  userId: string;
  userName: string;
  userEmail: string;
  itemName: string;
  itemPrice: number;
  respondedAt: string; // ISO datetime
}
