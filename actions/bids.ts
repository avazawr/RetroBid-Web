"use server";

import type { CreateBidDto } from "@/types/bid";
import { createBid } from "@/services/bids";

export async function createBidAction(auctionID: string, data: CreateBidDto) {
  try {
    return await createBid(auctionID, data);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Creation failed",
    };
  }
}
