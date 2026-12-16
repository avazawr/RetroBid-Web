"use client";

import { useForm } from "react-hook-form";
import type { CreateAuctionDto } from "@/types/auction";
import { createAuctionAction } from "@/actions/auction";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type AuctionFormValues = {
  title: string;
  description: string;
  startingPrice: number;
  endsAt?: string;
};

export default function CreateAuctionForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AuctionFormValues>();

  async function onSubmit(data: AuctionFormValues) {
    const payload: CreateAuctionDto = {
      title: data.title.trim(),
      description: data.description.trim(),
      startingPriceInCents: Math.round(data.startingPrice * 100),
      ...(data.endsAt && {
        endsAt: new Date(data.endsAt).toISOString(),
      }),
    };

    const result = await createAuctionAction(payload);

    if (result && !result.success) {
      setError("root.server", {
        message: result.message,
      });
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          maxLength={120}
          {...register("title", {
            required: "Title is required",
            maxLength: {
              value: 120,
              message: "Maximum 120 characters",
            },
            validate: (value) => value.trim().length > 0 || "Title is required",
          })}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          maxLength={2000}
          rows={5}
          {...register("description", {
            required: "Description is required",
            maxLength: {
              value: 2000,
              message: "Maximum 2000 characters",
            },
            validate: (value) =>
              value.trim().length > 0 || "Description is required",
          })}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="startingPrice">Starting price (€)</Label>
        <Input
          id="startingPrice"
          type="number"
          step="0.01"
          min="0.01"
          {...register("startingPrice", {
            required: "Starting price is required",
            valueAsNumber: true,
            validate: (value) =>
              (Number.isFinite(value) && value >= 0.01) ||
              "Price must be at least €0.01",
          })}
        />
        {errors.startingPrice && (
          <p className="text-sm text-destructive">
            {errors.startingPrice.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="endsAt">Auction end date (optional)</Label>
        <Input
          id="endsAt"
          type="datetime-local"
          {...register("endsAt", {
            validate: (value) => {
              if (!value) return true;

              const selectedDate = new Date(value);

              return (
                (Number.isFinite(selectedDate.getTime()) &&
                  selectedDate.getTime() > Date.now()) ||
                "End date must be in the future"
              );
            },
          })}
        />
        {errors.endsAt && (
          <p className="text-sm text-destructive">{errors.endsAt.message}</p>
        )}
        <p className="text-xs text-muted-foreground">
          Leave empty to use the default duration of 3 days.
        </p>
      </div>

      {errors.root?.server && (
        <p className="text-sm text-destructive">{errors.root.server.message}</p>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create auction"}
      </Button>
    </form>
  );
}
