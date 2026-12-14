import "server-only";
import type { Bid } from "@/types/bid";

const API_URL = process.env.API_URL;

export async function getBidsByAuction(auctionID: string): Promise<Bid[]> {
  const response = await fetch(`${API_URL}/auctions/${auctionID}/bids`);

  if (!response.ok) {
    throw new Error("The server is not responding.");
  }

  const bids: Bid[] = await response.json();

  return bids.sort((a, b) => b.amountInCents - a.amountInCents);
}
