export default function Footer() {
  return (
    <div className="w-full flex items-center justify-center mt-5 mb-3">
      <p className="px-1">
        @{new Date().getFullYear()} Zaprojektowane i zbudowane przez:
      </p>
      <p className="font-semibold px-1"> Grzesiek z GoldenCode </p>
    </div>
  );
}
