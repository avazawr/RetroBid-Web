import { getAuctionById } from "@/services/auctions";
import { notFound } from "next/navigation";

export default async function AuctionPage({
  params,
}: PageProps<"/auctions/[id]">) {
  const { id } = await params;
  const auction = await getAuctionById(id);

  console.log("Auction:", auction);

  if (!auction) {
    notFound();
  }

  return (
    <>
      <h2>{auction.title}</h2>
    </>
  );
}
