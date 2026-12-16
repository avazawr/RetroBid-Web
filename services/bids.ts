import "server-only";
import type { Bid, CreateBidDto } from "@/types/bid";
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

export async function createBid(auctionID: string, data: CreateBidDto) {
  const token = await getToken();

  if (!token) {
    throw new Error("You must be signed in to place a bid.");
  }

  const response = await fetch(`${API_URL}/auctions/${auctionID}/bids`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      Array.isArray(error.message)
        ? error.message.join(", ")
        : error.message || "Failed to create bid.",
    );
  }

  return response.json();
}
