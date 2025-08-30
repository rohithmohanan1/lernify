# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Connecting to APIs

All the data fetching logic is centralized in `src/lib/api.ts`. Currently, it uses mock data to simulate API calls with a delay.

To connect to your own backend or a third-party API, you can modify the functions in `src/lib/api.ts`.

For example, to fetch courses from your API, you could replace the content of `getCourses` with something like this:

```typescript
import type { Course } from '@/lib/types';

export const getCourses = async (): Promise<Course[]> => {
  const response = await fetch('https://your-api.com/courses');
  if (!response.ok) {
    throw new Error('Failed to fetch courses');
  }
  const courses = await response.json();
  return courses;
};
```

Make sure your API returns data in the format defined by the types in `src/lib/types.ts`.
