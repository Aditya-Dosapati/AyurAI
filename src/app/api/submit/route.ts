import { NextResponse } from 'next/server';

import { submitToGoogleForm } from '@/lib/google-forms';

interface AssessmentData {
  name: string;
  email: string;
  age: string;
  gender: string;
  frame: string;
  skin: string;
  digestion: string;
  sleep: string;
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as AssessmentData;

    // Submit to Google Forms (App Script)
    const result = await submitToGoogleForm(data);

    if (!result.success) {
      console.error("Submission failed:", result.error);
      // We might validly want to return success=false here, or throw.
      // For now, let's return error response
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Assessment received" });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process assessment' },
      { status: 500 }
    );
  }
}