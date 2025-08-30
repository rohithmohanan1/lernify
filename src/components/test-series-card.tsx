import type { TestSeries } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TestSeriesCardProps {
  testSeries: TestSeries;
}

export function TestSeriesCard({ testSeries }: TestSeriesCardProps) {
  return (
    <Link href={`/test-series/${testSeries.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="line-clamp-2">{testSeries.name}</CardTitle>
          <CardDescription className="line-clamp-3 h-[60px]">{testSeries.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
           <div className="relative aspect-video w-full mb-4">
             <Image
              src={testSeries.imageUrl}
              alt={`Image for ${testSeries.name}`}
              fill
              className="object-cover rounded-md"
              data-ai-hint="online test exam"
            />
          </div>
          <div className="flex justify-between items-center text-sm font-medium text-primary">
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
