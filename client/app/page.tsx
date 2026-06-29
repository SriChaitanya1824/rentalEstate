"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Property = { id: string; title?: string };

export default function Home() {
  const [propsList, setPropsList] = useState<Property[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://localhost:5006/api/properties");
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const data = await res.json();
        setPropsList(data);
      } catch (err: any) {
        setError(err.message || String(err));
      }
    }
    load();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-16 px-6 bg-white dark:bg-black sm:items-start">
        <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={100} height={20} priority />

        <div className="w-full max-w-2xl">
          <h1 className="text-2xl font-semibold mb-4">Properties</h1>

          {error && <div className="text-red-600">Error: {error}</div>}

          {propsList === null ? (
            <div>Loading...</div>
          ) : propsList.length === 0 ? (
            <div>No properties found (API returned empty array).</div>
          ) : (
            <ul>
              {propsList.map((p) => (
                <li key={p.id} className="py-2 border-b">{p.title || p.id}</li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
