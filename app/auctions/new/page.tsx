import CreateAuctionForm from "@/components/CreateAuctionForm";
import { getToken } from "@/services/session";
import { redirect } from "next/navigation";

export default async function NewAuctionPage() {
  const token = await getToken();
  if (!token) {
    redirect("/login");
  }

  return (
    <>
      <h1>Create new auction</h1>
      <CreateAuctionForm />
    </>
  );
}
