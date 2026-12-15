"use server";

import { registerUser } from "@/services/auth";
import { loginUser } from "@/services/auth";
import { startSession, endSession } from "@/services/session";
import { redirect } from "next/navigation";

export async function registerAction(data: {
  username: string;
  password: string;
}) {
  try {
    const response = await registerUser(data);
    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Registration failed",
      };
    }

    const loginResult = await loginUser(data);

    await startSession(loginResult.accessToken);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Registration failed",
    };
  }

  redirect("/");
}

export async function loginAction(data: {
  username: string;
  password: string;
}) {
  try {
    const result = await loginUser(data);
    await startSession(result.accessToken);
  } catch {
    return {
      success: false,
      message: "Invalid username or password.",
    };
  }

  redirect("/");
}

export async function logoutAction() {
  await endSession();
  redirect("/");
}
