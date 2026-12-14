export interface Auction {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  createdAt: string;
  endsAt: string;
  owner_name: string;
  currentPriceInCents: number;
  bidCount: number;
  status: "open" | "closed";
  winner: string | null;
}
