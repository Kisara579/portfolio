import { NextResponse } from "next/server";

type ContactSubmission = {
  name: string;
  email: string;
  message: string;
};

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (typeof value !== "object" || value === null) return false;

  const submission = value as Record<string, unknown>;
  return (
    typeof submission.name === "string" &&
    typeof submission.email === "string" &&
    typeof submission.message === "string"
  );
}

export async function POST(request: Request) {
  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json(
      { error: "Contact form is not configured." },
      { status: 500 },
    );
  }

  let submission: unknown;
  try {
    submission = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!isContactSubmission(submission)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = {
    name: submission.name.trim(),
    email: submission.email.trim(),
    message: submission.message.trim(),
  };

  if (
    !data.name ||
    data.name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    data.email.length > 254 ||
    !data.message ||
    data.message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Please check your contact details and message." },
      { status: 400 },
    );
  }

  let formspreeUrl: URL;
  try {
    formspreeUrl = new URL(endpoint);
  } catch {
    return NextResponse.json(
      { error: "Contact form is not configured correctly." },
      { status: 500 },
    );
  }

  if (
    formspreeUrl.protocol !== "https:" ||
    formspreeUrl.hostname !== "formspree.io" ||
    !/^\/f\/[^/]+$/.test(formspreeUrl.pathname)
  ) {
    return NextResponse.json(
      { error: "Contact form is not configured correctly." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Message could not be delivered." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Message could not be delivered." },
      { status: 502 },
    );
  }
}
