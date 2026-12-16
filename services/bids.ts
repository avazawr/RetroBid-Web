import "server-only";
import type { Bid, CreateBidDto, MyBid, MyBidWithDetails } from "@/types/bid";
import { getToken } from "./session";
import { redirect } from "next/navigation";
import { getAuctionById } from "./auctions";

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

export async function getMyBids(): Promise<MyBidWithDetails[]> {
  const token = await getToken();

  if (!token) return [];

  const response = await fetch(`${API_URL}/auctions/my-bids`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    redirect("/login");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch my bids.");
  }

  const myBids: MyBid[] = await response.json();

  return Promise.all(
    myBids.map(async (bid) => {
      const auction = await getAuctionById(bid.id);

      return {
        ...bid,
        currentPriceInCents: auction.currentPriceInCents,
        endsAt: auction.endsAt,
      };
    }),
  );
}
