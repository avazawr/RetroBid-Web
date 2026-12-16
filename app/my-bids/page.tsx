import Link from "next/link";

import { getMyBids } from "@/services/bids";
import { formatPrice } from "@/lib/utils";
import { BidStatusBadge } from "@/components/BidStatusBadge";

export default async function MyBidsPage() {
  const myBids = await getMyBids();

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
              <div className="min-w-0 space-y-1">
                <Link
                  href={`/auctions/${bid.id}`}
                  className="font-semibold hover:underline"
                >
                  {bid.title}
                </Link>

                <p className="text-sm text-muted-foreground">
                  Your highest bid: {formatPrice(bid.myBid)}
                </p>
              </div>

              <BidStatusBadge status={bid.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
