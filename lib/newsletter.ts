const KITCOM_API_KEY = process.env.NEXT_PUBLIC_KITCOM_API_KEY;
const KITCOM_FORM_ID = process.env.NEXT_PUBLIC_KITCOM_FORM_ID;

export async function subscribeToNewsletter(email: string) {
  const response = await fetch(`https://api.kit.com/v3/forms/${KITCOM_FORM_ID}/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      api_key: KITCOM_API_KEY,
      email: email,
    }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Subscription failed');
  }
  
  return response.json();
}

