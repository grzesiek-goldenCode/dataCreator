"use client";
import { useEffect, useState } from "react";
import ItemsList from "./ItemsList";

// for live version add cities and services limit per one submit

type Props = {
  onGenerate: (data: { cities: string[]; services: string[] }) => void;
  resetSignal: number;
};

export default function DataForm({ onGenerate, resetSignal }: Props) {
  const [city, setCity] = useState<string>("");
  const [cities, setCities] = useState<string[]>([]);
  const [service, setService] = useState<string>("");
  const [services, setServices] = useState<string[]>([]);
  const [isError, setIsError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSucces, setIsSucces] = useState<boolean>(false);

  useEffect(() => {
    setCities([]);
    setServices([]);
    setCity("");
    setService("");
    setIsError(false);
    setIsLoading(false);
    setIsSucces(false);
  }, [resetSignal]);

  function handleAddCity(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (city.slice() === "") {
      setCity("");
      return;
    }
    if (cities.includes(city)) {
      setCity("");
    } else {
      setCities((prev) => [...prev, city]);
      setCity("");
    }
  }

  function handleAddService(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (service.slice() === "") {
      setService("");
      return;
    }
    if (services.includes(service)) {
      setService("");
    } else {
      setServices((prev) => [...prev, service]);
      setService("");
    }
  }

  async function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    console.log("click");
    if (cities.slice().length === 0 || services.slice().length === 0) {
      setIsError(true);
      setTimeout(() => setIsError(false), 3000);
      return isError;
    }
    setIsLoading(true);
    setIsError(false);
    setIsSucces(false);
    await onGenerate({ cities, services });
    setIsLoading(false);
  }

  function handleDeleteCity(id: string) {
    setCities((prev) => prev.filter((item) => item !== id));
  }

  function handleDeleteService(id: string) {
    setServices((prev) => prev.filter((item) => item !== id));
  }

  return (
    <div className="flex flex-col justify-center mb-5">
      <form
        id="form"
        className="flex flex-col items-center justify-center mt-7"
      >
        <span>
          <input
            name="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="miasto"
            className="form-input"
          />
          <button className="form-button" onClick={handleAddCity}>
            Dodaj miasto
          </button>
        </span>
        <span>
          <input
            name="service"
            type="text"
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder="usługa"
            className="form-input"
          />
          <button className="form-button" onClick={handleAddService}>
            Dodaj usługę
          </button>
        </span>
      </form>
      <ItemsList
        cities={cities}
        services={services}
        deleteCity={handleDeleteCity}
        deleteService={handleDeleteService}
      />
      {isError && <p className="text-red-400">Wypełnij wszystkie pola!</p>}
      <button
        className={`form-button mt-10 w-[60%] mx-auto ${
          isLoading ? " bg-gray-500" : ""
        }`}
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {!isLoading ? "Wyślij" : "Myśli..."}
      </button>
      {isSucces && <p>Dane:</p>}
    </div>
  );
}
