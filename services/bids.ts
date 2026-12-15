import "server-only";
import type { Bid } from "@/types/bid";
import { getToken } from "./session";

const API_URL = process.env.API_URL;

export async function getBidsByAuction(auctionID: string): Promise<Bid[]> {
  const token = await getToken();

  if (!token) {
    return [];
  }

  const headers = new Headers({ "Content-Type": "application/json" });
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}/auctions/${auctionID}/bids`, {
    headers,
  });

  if (!response.ok) {
    throw new Error("The server is not responding.");
  }

  const bids: Bid[] = await response.json();

  return bids.sort((a, b) => b.amountInCents - a.amountInCents);
}
