export interface Bid {
  id: string;
  createdAt: string;
  amountInCents: number;
}

export interface CreateBidDto {
  amountInCents: number;
}
