import { getTestSeries } from "@/lib/api";
import { TestSeriesCard } from "@/components/test-series-card";

export default async function TestSeriesPage() {
  const testSeries = await getTestSeries();

  return (
    <div className="container py-12">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Our Test Series</h1>
        <p className="text-lg text-muted-foreground">
          Prepare and excel with our comprehensive test series.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testSeries.map(item => (
          <TestSeriesCard key={item.id} testSeries={item} />
        ))}
      </div>
    </div>
  );
}
