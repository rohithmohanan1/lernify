import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Unlock Your Potential with Learnify
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Explore our expert-led courses and comprehensive test series designed to help you achieve your career goals.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/courses">
                    Browse Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/test-series">
                    View Test Series
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
              data-ai-hint="student learning online"
              height={600}
              src="https://picsum.photos/600/600"
              width={600}
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                Why Choose Us?
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                A Better Way to Learn
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We provide high-quality, affordable, and accessible education to help you advance your skills and career.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">Expert Instructors</h3>
              <p className="text-sm text-muted-foreground">
                Learn from industry professionals with years of real-world experience.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">Flexible Learning</h3>
              <p className="text-sm text-muted-foreground">
                Study at your own pace with on-demand video lectures and lifetime access.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <h3 className="text-lg font-bold">Career-Oriented</h3>
              <p className="text-sm text-muted-foreground">
                Our curriculum is designed to equip you with the skills demanded by the industry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
