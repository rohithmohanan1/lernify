export interface Course {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  price: number;
  duration: string;
  instructor: string;
}

export interface TestSeries {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  price: number;
  numberOfTests: number;
}
