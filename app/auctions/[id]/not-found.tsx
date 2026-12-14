import Link from "next/link";

export default function NotFound() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold">Not found</h2>

      <p className="my-4">Auction not found.</p>

      <Link href="/" className="underline">
        Auctions list
      </Link>
    </div>
  );
}
