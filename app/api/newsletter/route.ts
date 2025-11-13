import { NextResponse } from 'next/server';
import { subscribeToNewsletter } from '@/lib/newsletter';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }
    
    const result = await subscribeToNewsletter(email);
    
    return NextResponse.json(
      { message: 'Successfully subscribed!', data: result },
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 500 }
    );
  }
}

