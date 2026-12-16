export interface Bid {
  id: string;
  createdAt: string;
  amountInCents: number;
}

export interface CreateBidDto {
  amountInCents: number;
}

export type MyBidStatus = "leading" | "outbid" | "won" | "lost";

export interface MyBid {
  id: string;
  title: string;
  myBid: number;
  status: MyBidStatus;
}

export interface MyBidWithDetails extends MyBid {
  currentPriceInCents: number;
  endsAt: string;
}
