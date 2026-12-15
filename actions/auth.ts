"use server";

import { registerUser } from "@/services/auth";
import { loginUser } from "@/services/auth";

export async function registerAction(data: {
  username: string;
  password: string;
}) {
  const response = await registerUser(data);

  if (!response.ok) {
    const error = await response.json();
    return {
      success: false,
      message: error.message || "Registration failed",
    };
  }

  return {
    success: true,
  };
}

export async function loginAction(data: {
  username: string;
  password: string;
}) {
  const response = await loginUser(data);

  if (!response.ok) {
    const error = await response.json();
    return {
      success: false,
      message: error.message || "Login failed",
    };
  }

  return {
    success: true,
  };
}
