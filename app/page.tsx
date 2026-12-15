import { StatsCards } from "@/components/StatsCards";
import { ProductList } from "@/components/ProductList";
import { ActivityFeed } from "@/components/ActivityFeed";

export default function DashboardPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
        <h1 className="text-center p-2 bg-green-500 rounded-sm">Dashboard</h1>
        <StatsCards />
        <ProductList />
        <ActivityFeed />
      </div>
    </main>
  );
}