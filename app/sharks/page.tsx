import { getAllSharks } from "@/lib/queries";
import { SharkCard } from "@/components/ui/shark-card";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "The Sharks — Shark Tank India",
  description: "Meet every Shark from Shark Tank India — their deals, investment patterns, and favourite sectors.",
};

export default async function SharksPage() {
  const sharks = await getAllSharks();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
          Meet the Sharks
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          {sharks.length} Sharks. Who invested the most, what equity they took, and which sectors they bet on.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        {sharks.map((shark) => (
          <SharkCard key={shark.id} shark={shark} />
        ))}
      </div>
    </div>
  );
}
