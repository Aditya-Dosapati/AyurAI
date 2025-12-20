const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function submitToGoogleForm(data: Record<string, any>) {
  if (!GOOGLE_SCRIPT_URL) {
    console.warn('Google Script URL not found in environment variables');
    return { success: false, error: 'Configuration missing' };
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to submit to Google Sheet');
    }

    const result = await response.json();
    return { success: true, data: result };
  } catch (error) {
    console.error('Error submitting to Google Form:', error);
    return { success: false, error: 'Submission failed' };
  }
}
