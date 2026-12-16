import Countdown from "@/components/Countdown";
import CreateBidsBox from "@/components/CreateBidsBox";
import { getAuctionById } from "@/services/auctions";
import { getBidsByAuction } from "@/services/bids";
import { getToken } from "@/services/session";

import { notFound } from "next/navigation";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(price / 100);

export default async function AuctionPage({
  params,
}: PageProps<"/auctions/[id]">) {
  const token = await getToken();
  const { id } = await params;
  const auction = await getAuctionById(id);

  if (!auction) {
    notFound();
  }

  const sortedBids = token ? await getBidsByAuction(auction.id) : [];

  return (
    <>
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="border-b bg-muted/40 p-6 sm:p-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Auction details
          </p>

          <h1 className="text-3xl font-bold tracking-tight">{auction.title}</h1>

          <p className="mt-4 leading-relaxed text-muted-foreground">
            {auction.description}
          </p>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <p className="text-sm text-muted-foreground">Seller</p>
            <p className="mt-1 font-semibold">{auction.owner_name}</p>
          </div>
          <div className="grid grid-cols-2 divide-x ">
            <div>
              <p className="text-sm text-muted-foreground">Auction ends</p>
              <p className="mt-2 font-semibold">
                {new Date(auction.endsAt).toLocaleString("de-DE")}
              </p>
            </div>

            {auction.status === "open" ? (
              <div className="pl-4">
                <p className="text-sm text-muted-foreground">Time left:</p>
                <div className="mt-2 text-xl font-bold tabular-nums text-primary">
                  <Countdown endsAt={auction.endsAt} />
                </div>
              </div>
            ) : (
              <div className="pl-4">
                <p className="text-sm text-muted-foreground">Auction ended</p>
                {auction.winner !== null ? (
                  <p className="mt-2 font-semibold">Winner: {auction.winner}</p>
                ) : (
                  <p className="mt-2 font-semibold">Ended without bids</p>
                )}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Starting price</p>
            <p className="mt-1 text-lg font-semibold">
              {formatPrice(auction.startingPriceInCents)}
            </p>
          </div>
          <div className="rounded-lg bg-primary/10 p-4">
            <p className="text-sm text-muted-foreground">Current price</p>
            <p className="mt-1 text-2xl font-bold text-primary">
              {formatPrice(auction.currentPriceInCents)}
            </p>
          </div>
          {auction.status === "open" && (
            <div className="rounded-lg border p-4 sm:col-start-2 sm:justify-self-end sm:w-full">
              <CreateBidsBox
                sellerUsername={auction.owner_name}
                auctionId={auction.id}
                startingPriceInCents={auction.startingPriceInCents}
                currentPriceInCents={auction.currentPriceInCents}
                hasBids={sortedBids.length > 0}
              />
            </div>
          )}
        </div>
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-semibold">Bid history</h2>

        {!token ? (
          <p className="rounded-lg border bg-muted/30 p-6 text-center text-muted-foreground">
            Only signed-in users can view bid history.
          </p>
        ) : sortedBids.length === 0 ? (
          <p className="rounded-lg border bg-muted/30 p-6 text-center text-muted-foreground">
            No bids yet.
          </p>
        ) : (
          <div className="overflow-hidden rounded-xl border">
            {sortedBids.map((bid, index) => (
              <div
                key={bid.id}
                className="flex items-center justify-between gap-4 border-b p-4 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                    {index + 1}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    {new Date(bid.createdAt).toLocaleString("de-DE")}
                  </span>
                </div>

                <p className="font-semibold">
                  {(bid.amountInCents / 100).toLocaleString("de-DE", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
