import { getCourses } from "@/lib/api";
import { CourseCard } from "@/components/course-card";

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="container py-12">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Our Courses</h1>
        <p className="text-lg text-muted-foreground">
          Find the perfect course to kickstart or advance your career.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
