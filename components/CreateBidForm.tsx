"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createBidAction } from "@/actions/bids";
import { formatPrice } from "@/lib/utils";

type Props = {
  auctionId: string;
  minimumBidInCents: number;
};

type BidFormValues = {
  amount: number;
};

export default function CreateBidForm({ auctionId, minimumBidInCents }: Props) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BidFormValues>({
    defaultValues: {
      amount: minimumBidInCents / 100,
    },
  });

  async function onSubmit(data: BidFormValues) {
    const result = await createBidAction(auctionId, {
      amountInCents: Math.round(data.amount * 100),
    });

    if ("message" in result) {
      setError("root.server", {
        message: result.message,
      });
      return;
    }

    router.refresh();
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="amount">Your bid (€)</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          {...register("amount", {
            required: "Bid amount is required",
            valueAsNumber: true,
            validate: (value) => {
              if (!Number.isFinite(value)) {
                return "Please enter a valid amount";
              }

              const amountInCents = Math.round(value * 100);

              return (
                amountInCents >= minimumBidInCents ||
                `Minimum bid is ${formatPrice(minimumBidInCents)}`
              );
            },
          })}
        />

        {errors.amount && (
          <p className="text-sm text-destructive">{errors.amount.message}</p>
        )}
      </div>

      {errors.root?.server && (
        <p className="text-sm text-destructive">{errors.root.server.message}</p>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Placing bid..." : "Place bid"}
      </Button>
    </form>
  );
}
