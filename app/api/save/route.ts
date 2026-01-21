export const runtime = "nodejs";

import { saveToFile } from "@/lib/saveToFile";
import { PagesResponseSchema } from "@/types/zod";

export async function POST(req: Request) {
  const json = await req.json();
  const data = PagesResponseSchema.parse(json);
  await saveToFile(data);
  return Response.json({ succes: true });
}
