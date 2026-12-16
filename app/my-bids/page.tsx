import Link from "next/link";

import { getMyBids } from "@/services/bids";
import { formatPrice } from "@/lib/utils";
import { BidStatusBadge } from "@/components/BidStatusBadge";
import { MyBidWithDetails } from "@/types/bid";

export default async function MyBidsPage() {
  const myBids: MyBidWithDetails[] = await getMyBids();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Bids</h1>

      {myBids.length === 0 ? (
        <p className="text-muted-foreground">
          You haven't placed any bids yet.
        </p>
      ) : (
        <div className="space-y-3">
          {myBids.map((bid) => (
            <div
              key={bid.id}
              className="flex items-center justify-between gap-4 rounded-lg border p-4"
            >
              <div className="min-w-0 flex-1 space-y-3">
                <Link
                  href={`/auctions/${bid.id}`}
                  className="font-semibold hover:underline"
                >
                  {bid.title}
                </Link>

                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Your highest bid</p>
                    <p className="font-medium">{formatPrice(bid.myBid)}</p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">Current price</p>
                    <p className="font-medium">
                      {formatPrice(bid.currentPriceInCents)}
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">Auction ends</p>
                    <p className="font-medium">
                      {new Date(bid.endsAt).toLocaleString("de-DE")}
                    </p>
                  </div>
                </div>
              </div>

              <BidStatusBadge status={bid.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
