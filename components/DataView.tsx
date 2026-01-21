import { PagesResponse } from "@/types/types";
import { Props } from "@/types/types";

export default function DataView({ data }: Props) {
  console.log({ data });
  return (
    <div className="w-[80%] bg-sky-50 p-10 rounded-lg mt-10">
      <pre
        style={{
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",

          padding: "16px",
          borderRadius: "8px",
          maxHeight: "500px",
          overflow: "auto",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
