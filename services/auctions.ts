import "server-only";
import type { Auction, CreateAuctionDto } from "@/types/auction";
import { getToken } from "./session";

const API_URL = process.env.API_URL;

export async function getAuctions(status: string): Promise<Auction[]> {
  const response = await fetch(`${API_URL}/auctions?status=${status}`);

  if (!response.ok) {
    throw new Error("The server is not responding.");
  }

  const auctions: Auction[] = await response.json();

  return auctions.sort(
    (a, b) => new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime(),
  );
}

export async function getAuctionById(id: string) {
  const response = await fetch(`${API_URL}/auctions/${id}`);

  if (response.status === 404 || response.status === 400) {
    return null;
  }

  if (!response.ok) {
    throw new Error("RetroBid server is not responding.");
  }

  return response.json();
}

export async function createAuction(data: CreateAuctionDto) {
  const token = await getToken();

  if (!token) {
    throw new Error("You must be signed in to place a bid.");
  }

  const response = await fetch(`${API_URL}/auctions`, {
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
        : error.message || "Failed to create auction.",
    );
  }

  return response.json();
}
