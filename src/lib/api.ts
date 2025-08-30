import type { Course, TestSeries } from '@/lib/types';

const courses: Course[] = [
  {
    id: 'web-development-bootcamp',
    name: 'Web Development Bootcamp',
    description: 'Master HTML, CSS, JavaScript, and React to build modern web applications from scratch.',
    longDescription: 'Our comprehensive Web Development Bootcamp is designed for beginners and aspiring developers. This course covers everything from the fundamentals of HTML and CSS to advanced JavaScript concepts and building dynamic user interfaces with React. You will work on real-world projects to build a strong portfolio.',
    imageUrl: 'https://picsum.photos/600/400',
    price: 499.99,
    duration: '12 Weeks',
    instructor: 'Jane Doe',
  },
  {
    id: 'data-science-mastery',
    name: 'Data Science Mastery',
    description: 'Learn Python, Pandas, and Scikit-learn for data analysis and machine learning.',
    longDescription: 'Dive into the world of data science. This course will teach you how to use Python for data manipulation, analysis, and visualization. You will learn to build and evaluate machine learning models using popular libraries like Pandas, NumPy, and Scikit-learn. No prior programming experience is required.',
    imageUrl: 'https://picsum.photos/600/401',
    price: 599.99,
    duration: '16 Weeks',
    instructor: 'John Smith',
  },
  {
    id: 'ui-ux-design-essentials',
    name: 'UI/UX Design Essentials',
    description: 'From wireframing to prototyping, learn the fundamentals of user-centric design.',
    longDescription: 'This course provides a complete overview of the UI/UX design process. You will learn about user research, creating user personas, wireframing, prototyping, and usability testing. By the end, you will be proficient in using tools like Figma to create beautiful and intuitive digital products.',
    imageUrl: 'https://picsum.photos/600/402',
    price: 349.99,
    duration: '8 Weeks',
    instructor: 'Emily White',
  },
    {
    id: 'digital-marketing-pro',
    name: 'Digital Marketing Pro',
    description: 'Understand SEO, SEM, social media marketing, and content strategy to grow online presence.',
    longDescription: 'Become a digital marketing professional. This course covers all key aspects of online marketing including Search Engine Optimization (SEO), Search Engine Marketing (SEM), email marketing, social media strategy, and content creation. Learn to drive traffic, generate leads, and increase sales.',
    imageUrl: 'https://picsum.photos/600/403',
    price: 299.99,
    duration: '6 Weeks',
    instructor: 'Michael Brown',
  },
];

const testSeries: TestSeries[] = [
  {
    id: 'react-certification-prep',
    name: 'React Certification Prep',
    description: 'A series of challenging tests to prepare you for official React developer certification exams.',
    longDescription: 'Ace your React developer certification with our comprehensive test series. This package includes a wide range of multiple-choice questions and coding challenges that cover all core React concepts, hooks, state management, and performance optimization. Get detailed feedback and performance analysis.',
    imageUrl: 'https://picsum.photos/600/404',
    price: 99.99,
    numberOfTests: 15,
  },
  {
    id: 'javascript-coding-challenges',
    name: 'JavaScript Coding Challenges',
    description: 'Sharpen your problem-solving skills with our curated collection of JavaScript challenges.',
    longDescription: 'Put your JavaScript knowledge to the test. This series features hundreds of coding challenges ranging from easy to expert level. It is perfect for interview preparation or just for honing your algorithmic thinking and coding skills in JavaScript. Includes detailed solutions and explanations.',
    imageUrl: 'https://picsum.photos/600/405',
    price: 79.99,
    numberOfTests: 50,
  },
  {
    id: 'full-stack-interview-kit',
    name: 'Full-Stack Interview Kit',
    description: 'Mock tests covering front-end, back-end, and database questions for your next interview.',
    longDescription: 'This test series is the ultimate preparation kit for full-stack developer interviews. It covers a vast array of topics including data structures, algorithms, system design, JavaScript, Node.js, databases (SQL & NoSQL), and common front-end frameworks. Simulate real interview pressure with timed tests.',
    imageUrl: 'https://picsum.photos/600/406',
    price: 129.99,
    numberOfTests: 25,
  },
];


export const getCourses = async (): Promise<Course[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return courses;
};

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return courses.find(course => course.id === id);
};

export const getTestSeries = async (): Promise<TestSeries[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return testSeries;
};

export const getTestSeriesById = async (id: string): Promise<TestSeries | undefined> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return testSeries.find(item => item.id === id);
};
