import "server-only";

const API_URL = process.env.API_URL;

export async function getAuctions() {
  const response = await fetch(`${API_URL}/auctions`);

  if (!response.ok) {
    throw new Error("The server is not responding.");
  }

  return response.json();
}
