import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Auction } from "@/types/auction";
import Link from "next/link";

export default function AuctionCard({ auction }: { auction: Auction }) {
  const isClosed = auction.status === "closed",
    hasWinner = auction.winner !== null;

  return (
    <Card className="mb-[10px]" key={auction.id}>
      <CardHeader>
        <Link
          className="block font-semibold no-underline"
          href={`/auctions/${auction.id}`}
        >
          <CardTitle>{auction.title}</CardTitle>
        </Link>
        <span>Seller: {auction.owner_name}</span>
      </CardHeader>

      <CardContent>
        <p className="mb-2 text-muted-foreground">{auction.description}</p>

        <div className="flex flex-wrap justify-between gap-3 text-sm">
          <span>Price: {(auction.currentPriceInCents / 100).toFixed(2)} €</span>

          {isClosed ? (
            hasWinner ? (
              <span>Winner: {auction.winner}</span>
            ) : (
              <span>Nobody bid</span>
            )
          ) : (
            <>
              <span>Bids: {auction.bidCount}</span>
              <span>
                Ends: {new Date(auction.endsAt).toLocaleString("de-DE")}
              </span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
