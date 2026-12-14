import "server-only";
import type { Auction } from "@/types/auction";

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

  console.log("API status:", response.status);

  if (response.status === 404 || response.status === 400) {
    return null;
  }

  if (!response.ok) {
    throw new Error("RetroBid server is not responding.");
  }

  return response.json();
}
