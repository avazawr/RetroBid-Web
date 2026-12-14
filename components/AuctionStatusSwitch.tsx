"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function AuctionStatusSwitch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isClosed = searchParams.get("status") === "closed";

  return (
    <div className="mb-6 flex items-center gap-3">
      <Label htmlFor="auction-status">Open auctions</Label>

      <Switch
        id="auction-status"
        checked={isClosed}
        onCheckedChange={(checked) => {
          router.push(checked ? "/?status=closed" : "/");
        }}
      />

      <Label htmlFor="auction-status">Completed auctions</Label>
    </div>
  );
}
