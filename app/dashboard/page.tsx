import { StatsCards } from "@/components/StatsCards";
import { ProductList } from "@/components/ProductList";
import { OrderForm } from "@/components/OrderForm";
import { ActivityFeed } from "@/components/ActivityFeed";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500">
              Məhsullar, sifarişlər və fəaliyyət tarixçəsi
            </p>
          </div>
          <span className="rounded-sm bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
            Canlı
          </span>
        </header>

        <StatsCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <ProductList />
          </div>

          <aside className="space-y-6">
            <OrderForm />
            <ActivityFeed />
          </aside>
        </div>
      </div>
    </main>
  );
}