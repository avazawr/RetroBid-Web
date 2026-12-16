import { Badge } from "@/components/ui/badge";
import type { MyBidStatus } from "@/types/bid";

const statusConfig: Record<
  MyBidStatus,
  {
    label: string;
    variant: "default" | "secondary" | "destructive" | "outline";
  }
> = {
  leading: { label: "Leading", variant: "default" },
  outbid: { label: "Outbid", variant: "destructive" },
  won: { label: "Won", variant: "default" },
  lost: { label: "Lost", variant: "secondary" },
};

export function BidStatusBadge({ status }: { status: MyBidStatus }) {
  const config = statusConfig[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
