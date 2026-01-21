type ItemsProps = {
  cities: string[];
  services: string[];
  deleteCity: (id: string) => void;
  deleteService: (id: string) => void;
};

export default function ItemsList({
  cities,
  services,
  deleteCity,
  deleteService,
}: ItemsProps) {
  return (
    <div className="flex flex-col items-center justify-center mt-5">
      <div className="flex items-center justify-center mt-5">
        {cities.map((city) => (
          <p key={city} className="bg-gray-300 p-2 rounded-lg mx-2">
            {city}{" "}
            <button
              className="px-2 hover:bg-gray-100 rounded-md font-semibold"
              onClick={() => deleteCity(city)}
            >
              X
            </button>
          </p>
        ))}
      </div>

      <div className="flex items-center justify-center mt-5">
        {services.map((service, index) => (
          <p key={index} className="bg-gray-300 p-2 rounded-lg mx-2">
            {service}
            <button
              className="px-2 hover:bg-gray-100 rounded-md font-semibold"
              onClick={() => deleteService(service)}
            >
              X
            </button>
          </p>
        ))}
      </div>
    </div>
  );
}
