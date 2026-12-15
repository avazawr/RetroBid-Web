"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { registerAction } from "@/actions/auth";

type RegisterFormData = {
  username: string;
  password: string;
};

export default function RegisterForm() {
  async function onSubmit(data: RegisterFormData) {
    const result = await registerAction(data);
    if (!result.success) {
      setError("root.server", {
        message: result.message,
      });
    }
  }

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormData>();

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          {...register("username", {
            required: "Username is required",
          })}
        />
        {errors.username && (
          <p className="text-sm text-destructive">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 15,
              message: "Password must be at least 15 characters long",
            },
          })}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
        {errors.root?.server && (
          <p className="text-sm text-destructive">
            {errors.root.server.message}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full">
        Register
      </Button>
    </form>
  );
}
