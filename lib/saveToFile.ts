import fs from "fs/promises";
import path from "path";
import { PagesResponse } from "@/types/types";

export async function saveToFile(data: PagesResponse) {
  const filePath = path.join(process.cwd(), "data", "pages.json");

  await fs.writeFile("pages.json", JSON.stringify(data, null, 2), "utf-8");
}
