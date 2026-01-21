export const runtime = "nodejs";

import OpenAI from "openai";
import { NextResponse } from "next/server";
import { PagesResponseSchema } from "@/types/zod";

const client = new OpenAI();

export async function POST(req: Request) {
  const { cities, services } = await req.json();

  if (cities.slice().lenght === 0 || services.slice().lenght === 0) {
    return new Response(
      JSON.stringify({ error: "Uzupełnij wszystkie pola!" }),
      { status: 400 },
    );
  }

  const response = await client.responses.create({
    model: "gpt-5-nano",

    input: [
      {
        role: "developer",
        content: `Jesteś doświadczonym copywriterem SEO piszącym w języku polskim.

Twoim zadaniem jest wygenerowanie treści dla podstron typu landing page
dla KAŻDEJ kombinacji miasta i usługi na podstawie podanych list.

Zasady:
1. Całość wyłącznie w języku polskim.
2. Używaj poprawnej odmiany nazw miast i usług.
3. Styl: naturalny, marketingowy, krótki i konkretny.
4. Każda podstrona musi mieć unikalną treść.
5. Nie dodawaj żadnych komentarzy ani tekstu poza JSON.
6. Odpowiedź MUSI być poprawnym JSON-em.

Dla każdej kombinacji miasta i usługi wygeneruj obiekt w formacie:

{
  "city": "...",
  "service": "...",
  "content": {
    "title": "...",
    "intro": "...",
    "description": "..."
  }
}

Zbierz wszystkie obiekty w jednej tablicy pod kluczem "pages".

Dane wejściowe:
miasta: ${cities},
usługi: ${services}`,
      },
    ],
  });
  const parsed = JSON.parse(response.output_text);
  const data = PagesResponseSchema.parse(parsed);
  return NextResponse.json(data);
}
