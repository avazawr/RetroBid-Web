import type { Auction } from "@/types/auction";
import { getAuctions } from "@/services/auctions";

import AuctionStatusSwitch from "@/components/AuctionStatusSwitch";
import AuctionCard from "@/components/AuctionCard";

type Props = {
  searchParams: Promise<{ status?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const { status } = await searchParams;

  const auctions: Auction[] = await getAuctions(
    status === "closed" ? "closed" : "open",
  );

  return (
    <>
      <AuctionStatusSwitch />

      {auctions.length === 0 ? (
        <p className="state-message">No auctions found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {auctions.map((auction: Auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      )}
    </>
  );
}
