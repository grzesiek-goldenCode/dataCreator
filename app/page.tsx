import DataForm from "@/components/Form";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold">Data Generator v1.0</h1>
      <DataForm />
    </div>
  );
}
