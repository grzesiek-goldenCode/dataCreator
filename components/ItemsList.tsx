type ItemsProps = {
  cities: string[];
  services: string[];
};

export default function ItemsList({ cities, services }: ItemsProps) {
  return (
    <div className="flex flex-col items-center justify-center mt-5">
      <div className="flex items-center justify-center mt-5">
        {cities.map((city, index) => (
          <p key={index} className="bg-gray-300 p-2 rounded-lg mx-2">
            {city}{" "}
          </p>
        ))}
      </div>

      <div className="flex items-center justify-center mt-5">
        {services.map((service, index) => (
          <p key={index} className="bg-gray-300 p-2 rounded-lg mx-2">
            {service}
          </p>
        ))}
      </div>
    </div>
  );
}
