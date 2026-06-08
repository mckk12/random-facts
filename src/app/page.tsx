"use client";

import Header from "@/components/layout/Header";
import FactControls from "@/components/facts/FactControls";
import FactDisplay from "@/components/facts/FactDisplay";
import { useFact } from "@/hooks/useFact";

export default function Home() {
  const { category, data, error, loading, setCategory, fetchFact } = useFact();

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#3a1c16_0%,#120f17_40%,#08090d_100%)] text-stone-50">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
        <Header />
        <FactControls
          selectedCategory={category}
          onSelectCategory={setCategory}
          onFetchFact={fetchFact}
          loading={loading}
        />
        <FactDisplay data={data} error={error} loading={loading} />
      </div>
    </main>
  );
}
