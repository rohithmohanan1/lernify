import type { Course } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="line-clamp-2">{course.name}</CardTitle>
          <CardDescription className="line-clamp-3 h-[60px]">{course.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="relative aspect-video w-full mb-4">
             <Image
              src={course.imageUrl}
              alt={`Image for ${course.name}`}
              fill
              className="object-cover rounded-md"
              data-ai-hint="online course"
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
