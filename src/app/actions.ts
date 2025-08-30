'use server';

import { z } from 'zod';

const interestSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }).optional().or(z.literal('')),
  itemId: z.string(),
});

export async function submitInterest(prevState: any, formData: FormData) {
  const validatedFields = interestSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    itemId: formData.get('itemId'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check the form fields.',
    };
  }
  
  // Simulate API call
  console.log('Form data submitted:', validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { message: 'Thank you for your interest! We will be in touch shortly.' };
}
