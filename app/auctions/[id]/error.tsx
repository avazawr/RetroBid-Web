"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold">The server is not responding</h2>

      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
