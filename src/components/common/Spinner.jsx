export default function Spinner({ size = "h-5 w-5", className = "" }) {
  return (
    <div
      className={`inline-block ${size} border-2 border-gray-300 border-t-transparent rounded-full animate-spin ${className}`}
    />
  );
}

