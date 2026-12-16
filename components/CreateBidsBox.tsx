import { getUsername } from "@/services/session";
import Link from "next/link";
import CreateBidForm from "./CreateBidForm";

type Props = {
  sellerUsername: string;
  auctionId: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  hasBids: boolean;
};

export default async function CreateBidsBox({
  sellerUsername,
  auctionId,
  startingPriceInCents,
  currentPriceInCents,
  hasBids,
}: Props) {
  const username = await getUsername();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Place a Bid</h2>

      {!username ? (
        <Link
          href="/login"
          className="text-primary hover:underline underline-offset-4 transition-colors"
        >
          Sign in to place a bid
        </Link>
      ) : username === sellerUsername ? (
        <p>You cannot bid on your own auction.</p>
      ) : (
        <CreateBidForm
          auctionId={auctionId}
          minimumBidInCents={
            hasBids ? currentPriceInCents + 1 : startingPriceInCents
          }
        />
      )}
    </div>
  );
}
