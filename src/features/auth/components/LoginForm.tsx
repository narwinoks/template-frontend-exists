"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "../types/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";

export const LoginForm = ()  => {
//   const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Setup React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormData)  => {
    setIsLoading(true);
    
    // Simulasi API Call (Nanti ganti dengan axios ke Golang)
    console.log("Login Data:", data);
    
    setTimeout(() => {
      setIsLoading(false);
      // router.push("/dashboard"); // Redirect jika sukses
      alert("Login Berhasil (Simulasi)");
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <Input
          id="username"
          label="Username"
          placeholder="Masukkan username Anda"
          type="text"
          error={errors.username?.message}
          {...register("username")} // Register ke hook form
        />
        
        <Input
          id="password"
          label="Password"
          placeholder="••••••••"
          type="password"
          error={errors.password?.message}
          {...register("password")}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="remember"
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="remember" className="text-sm text-gray-500">
            Ingat saya
          </label>
        </div>
        <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
          Lupa password?
        </a>
      </div>

      <Button type="submit" isLoading={isLoading}>
        Masuk ke Sistem
      </Button>
    </form>
  );
};