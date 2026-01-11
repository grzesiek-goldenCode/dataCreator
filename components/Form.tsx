"use client";
import { useState } from "react";
import ItemsList from "./ItemsList";

// for live version add cities and services limit per one submit

export default function DataForm() {
  const [city, setCity] = useState<string>("");
  const [cities, setCities] = useState<string[]>([]);
  const [service, setService] = useState<string>("");
  const [services, setServices] = useState<string[]>([]);
  const [isError, setIsError] = useState<boolean>(false);

  function handleAddCity(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    if (cities.includes(city)) {
      setCity("");
    } else {
      setCities((prev) => [...prev, city]);
      setCity("");
    }
  }

  function handleAddService(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (services.includes(service)) {
      setService("");
    } else {
      setServices((prev) => [...prev, service]);
      setService("");
    }
  }

  function handleSubmit() {
    if (cities.slice().length === 0 || services.slice().length === 0) {
      setIsError(true);
      setTimeout(() => setIsError(false), 3000);
      return isError;
    }
  }

  return (
    <div className="flex flex-col justify-center">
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
      <ItemsList cities={cities} services={services} />
      {isError && <p className="text-red-400">Wypełnij wszystkie pola!</p>}
      <button
        className="form-button mt-10 w-[60%] mx-auto"
        onClick={handleSubmit}
      >
        Wyślij!
      </button>
    </div>
  );
}
