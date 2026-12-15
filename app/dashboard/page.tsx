import { ProductList } from "@/components/ProductList";

export default function DashboardPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <h1 className="text-center p-2 bg-green-500 my-2 mx-4 rounded-sm">Dashboard</h1>
      <ProductList />
    </main>
  );
}