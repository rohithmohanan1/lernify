import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="space-y-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight text-center font-headline">About Learnify</h1>
        <p className="text-xl text-muted-foreground text-center">
          Our mission is to make high-quality education accessible to everyone, everywhere.
        </p>
        
        <div className="relative aspect-video w-full">
          <Image
            src="https://picsum.photos/1200/600"
            alt="A diverse group of students learning"
            fill
            className="object-cover rounded-lg"
            data-ai-hint="team collaboration"
          />
        </div>

        <div className="prose max-w-none prose-p:text-muted-foreground">
          <h2 className="font-headline">Our Story</h2>
          <p>
            Founded in 2024, Learnify started with a simple idea: learning should be a lifelong journey, not a destination. In a rapidly changing world, continuous skill development is crucial. We saw a gap between traditional education and the practical skills needed in the modern workplace. That's why we created a platform that not only teaches theoretical concepts but also emphasizes hands-on, project-based learning.
          </p>
          
          <h2 className="font-headline">Our Vision</h2>
          <p>
            We envision a world where anyone can build the life they imagine through affordable and effective learning. Whether you're looking to switch careers, advance in your current role, or simply explore a new passion, Learnify provides the tools and community to support you. Our courses are crafted by industry experts and our test series are designed to give you the confidence you need to succeed.
          </p>

          <h2 className="font-headline">Join Our Community</h2>
          <p>
            Learning is better together. When you enroll in a Learnify course, you're not just getting video content; you're joining a vibrant community of learners, mentors, and instructors. We are committed to your success and are excited to be a part of your learning journey.
          </p>
        </div>
      </div>
    </div>
  );
}
