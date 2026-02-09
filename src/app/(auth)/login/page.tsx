import Image from "next/image";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selamat Datang",
};

export default function LoginPage() {
  return (
    <div className="w-full min-h-screen grid lg:grid-cols-2">
      
      <div className="hidden lg:flex flex-col justify-center items-center bg-blue-50 relative p-12">
        <div className="relative w-full max-w-lg aspect-square">
          <Image
            src="/images/doctor-vector.svg" 
            alt="Dokter Memeriksa Pasien"
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="mt-8 text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">SIMRS STANDART V1</h2>
          <p className="text-slate-600">
            Kelola data pasien dan rekam medis dengan lebih efisien, aman, dan terintegrasi.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Selamat Datang
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Silakan masukkan username dan password untuk mengakses dashboard.
            </p>
          </div>
          <LoginForm />
          <p className="text-center text-sm text-slate-600 mt-6">
            Belum punya akun?{" "}
            <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
              Hubungi IT Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}