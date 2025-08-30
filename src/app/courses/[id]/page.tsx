import { getCourseById } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Clock, User, DollarSign } from "lucide-react";
import { InterestForm } from "@/components/interest-form";

export default async function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = await getCourseById(params.id);

  if (!course) {
    notFound();
  }

  return (
    <div className="container py-12">
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold font-headline">{course.name}</h1>
            <p className="text-lg text-muted-foreground">{course.description}</p>
          </div>
          
          <div className="relative aspect-video w-full">
            <Image
              src={course.imageUrl}
              alt={`Cover image for ${course.name}`}
              fill
              className="object-cover rounded-lg border"
              data-ai-hint="online course"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <Badge variant="secondary" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{course.instructor}</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span>{course.price.toFixed(2)}</span>
            </Badge>
          </div>

          <article className="prose max-w-none prose-p:text-muted-foreground">
            <h2 className="font-headline">About this course</h2>
            <p>{course.longDescription}</p>
          </article>
        </div>
        
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <InterestForm itemId={course.id} itemType="Course" />
          </div>
        </div>
      </div>
    </div>
  );
}
