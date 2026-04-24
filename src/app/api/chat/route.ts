import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const userMessage = message.toLowerCase();
    let reply = "I'm a simple mock bot! I didn't understand that. Try asking about 'items', 'help', or saying 'hello'.";

    if (userMessage.includes('hello') || userMessage.includes('hi')) {
      reply = "Hello there! How can I help you today?";
    } else if (userMessage.includes('help')) {
      reply = "I can help you understand this application. You can manage items in the database using the form on the left.";
    } else if (userMessage.includes('item') || userMessage.includes('items')) {
      reply = "Items are entities stored in our database. You can add new items or delete existing ones from the dashboard!";
    } else if (userMessage.includes('who are you')) {
      reply = "I am a simple mock AI assistant built into this Next.js app.";
    }

    // Simulate network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
