"use server";

import type { CreateAuctionDto } from "@/types/auction";
import { redirect } from "next/navigation";
import { createAuction } from "@/services/auctions";

export async function createAuctionAction(data: CreateAuctionDto) {
  try {
    await createAuction(data);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Creation failed",
    };
  }

  redirect("/");
}
