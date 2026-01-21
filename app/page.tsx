"use client";
import DataView from "@/components/DataView";
import DwonloadFile from "@/components/DownloadFile";
import DataForm from "@/components/Form";
import { PagesResponse } from "@/types/types";

import { useState } from "react";

export default function Home() {
  const [resData, setResData] = useState<PagesResponse | null>(null);
  const [resetSignal, setResetSignal] = useState<number>(0);

  async function handleGenerate(data: {
    cities: string[];
    services: string[];
  }) {
    const cities = data.cities;
    const services = data.services;
    try {
      const response = await fetch("/api/send-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cities, services }),
      });
      if (!response.ok) throw new Error("Błąd serwera!");
      const data = await response.json();

      setResData(data);
    } catch (err: unknown) {
      console.log(err);
    }
  }

  function clearAll() {
    setResData(null);
    setResetSignal((v) => v + 1);
  }
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold">Data Generator v1.0</h1>
      <DataForm onGenerate={handleGenerate} resetSignal={resetSignal} />
      <button className="form-button" onClick={clearAll}>
        Zacznij od nowa
      </button>
      {resData && <DwonloadFile data={resData} />}
      {resData && <DataView data={resData} />}
    </div>
  );
}
