import { getTestSeriesById } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { FileText, DollarSign } from "lucide-react";
import { InterestForm } from "@/components/interest-form";

export default async function TestSeriesDetailPage({ params }: { params: { id: string } }) {
  const testSeries = await getTestSeriesById(params.id);

  if (!testSeries) {
    notFound();
  }

  return (
    <div className="container py-12">
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold font-headline">{testSeries.name}</h1>
            <p className="text-lg text-muted-foreground">{testSeries.description}</p>
          </div>
          
          <div className="relative aspect-video w-full">
            <Image
              src={testSeries.imageUrl}
              alt={`Cover image for ${testSeries.name}`}
              fill
              className="object-cover rounded-lg border"
              data-ai-hint="online test exam"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <Badge variant="secondary" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>{testSeries.numberOfTests} Tests</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span>{testSeries.price.toFixed(2)}</span>
            </Badge>
          </div>

          <article className="prose max-w-none prose-p:text-muted-foreground">
            <h2 className="font-headline">About this test series</h2>
            <p>{testSeries.longDescription}</p>
          </article>
        </div>
        
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <InterestForm itemId={testSeries.id} itemType="Test Series" />
          </div>
        </div>
      </div>
    </div>
  );
}
