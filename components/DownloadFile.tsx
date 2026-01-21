import { Props } from "@/types/types";
import fs from "fs/promises";
import { toast } from "sonner";
export default function DwonloadFile({ data }: Props) {
  async function handleSave() {
    await fetch("api/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    toast.success("Zawartość zapisana do pliku!");
  }
  return (
    <button onClick={handleSave} className="form-button">
      Pobierz plik
    </button>
  );
}
