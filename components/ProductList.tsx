'use client'
import { useState } from 'react'
import useSWR, { useSWRConfig } from "swr";
import { fetcher } from "@/lib/fetcher";

type Product = { id: number; name: string; price: number; stock: number };
type Data = { items: Product[]; total: number };

export function ProductList() {
  const [q, setQ] = useState("");
  
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [formError, setFormError] = useState("");

  const { mutate: globalMutate } = useSWRConfig();
  const { data, error, isLoading, mutate } = useSWR<Data>(
    `/api/products?q=${encodeURIComponent(q)}`,
    fetcher
  );

  async function add(e: React.FormEvent) {
    globalMutate("/api/reports");
    e.preventDefault();
    setFormError("");
    const body = { name, price: Number(price), stock: Number(stock) };
    const temp: Product = { id: -1, ...body };
    const withItem = (d: Data | undefined, p: Product): Data => ({
      items: [p, ...(d?.items ?? [])],
      total: (d?.total ?? 0) + 1,
    });

    try {
      await mutate(
        async (current) => {
          const res = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          if (!res.ok) throw new Error("Əlavə alınmadı");
          return withItem(current, await res.json());
        },
        {
          optimisticData: (current) => withItem(current, temp),
          rollbackOnError: true,
          revalidate: true,
        }
      );
      setName("");
      setPrice("");
      setStock("");
    } catch {
      setFormError("Məhsul əlavə olunmadı, məlumatı yoxlayın");
    }
  }

  return (
    <div >
      <form onSubmit={add} className='items-center justify-center p-4 gap-2 rounded-sm mx-4 my-2'>
        <input className='border border-gray-300 rounded-sm p-2' value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad" />
        <input className='border border-gray-300 rounded-sm p-2' value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Qiymət" />
        <input className='border border-gray-300 rounded-sm p-2' value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Stok" />
        <button className='bg-green-400 text-white p-2 rounded-sm transition-all duration-300 hover:bg-green-600 hover:text-gray-100'>Əlavə et</button>
        {formError && <p className='text-red-500'>{formError}</p>}
      </form>
      <h1 className='p-2'>Axtar</h1>
      <input className='mb-2 border border-gray-300 rounded-sm p-2' value={q} onChange={(e) => setQ(e.target.value)} placeholder="Axtar..." />
      {isLoading && <p>Yüklənir...</p>}
      {error && <p>Xəta baş verdi</p>}
      <ul className="flex flex-col gap-2">
        {data?.items.map((p) => (
          <li key={p.id} className="rounded-sm p-3 bg-green-400">
            {p.name} - ${p.price} (stok: {p.stock})
          </li>
        ))}
      </ul>
      {data && <p>Cəmi: {data.total}</p>}
    </div>
  );
}