import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import type { Auction } from "@/types/auction";

export default async function Home() {
  const response = await fetch("http://localhost:4000/auctions");
  const auctions: Auction[] = await response.json();

  console.log(auctions);

  return auctions.length === 0 ? (
    <p className="state-message">No auctions.</p>
  ) : (
    auctions.map((auction: Auction) => (
      <Link
        key={auction.id}
        className="block font-semibold no-underline"
        href={`/auctions/${auction.id}`}
      >
        <Card className="mb-[10px]">
          <CardHeader>
            <CardTitle>{auction.title}</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="mb-2 text-muted-foreground">{auction.description}</p>

            <div className="flex flex-wrap justify-between gap-3 text-sm">
              <span>
                Price: {(auction.currentPriceInCents / 100).toFixed(2)} €
              </span>
              <span>Bids: {auction.bidCount}</span>
              <span>Seller: {auction.owner_name}</span>
              <span>
                Ends: {new Date(auction.endsAt).toLocaleString("de-DE")}
              </span>
              <span>Status: {auction.status}</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    ))
  );
}
