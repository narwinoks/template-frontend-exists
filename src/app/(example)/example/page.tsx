import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contoh Halaman", 
  description: "Ini adalah halaman contoh untuk mengetes dynamic title",
};

export default function ExamplePage() : React.JSX.Element {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Selamat Datang di Halaman Contoh
        </h1>
        <p className="text-slate-600">
          Coba lihat <strong>Tab Browser</strong> Anda di atas 👆.
        </p>
      </div>

      <div className="bg-blue-50 p-4 rounded-md border border-blue-100 text-blue-800">
        <p>
          Judul halaman ini otomatis terformat menjadi: <br />
          <code className="font-mono font-bold text-lg">
            SIMRS STANDART | Contoh Halaman
          </code>
        </p>
      </div>
    </div>
  );
}