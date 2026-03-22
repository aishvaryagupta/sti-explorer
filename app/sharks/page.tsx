import { getAllSharks } from "@/lib/queries";
import { SharkCard } from "@/components/ui/shark-card";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Sharks",
  description: "Meet every shark from Shark Tank India — their deals, investment patterns, and favorite sectors.",
};

export default async function SharksPage() {
  const sharks = await getAllSharks();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        All Sharks
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sharks.map((shark) => (
          <SharkCard key={shark.id} shark={shark} />
        ))}
      </div>
    </div>
  );
}
