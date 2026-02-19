export default function Footer() {
  return (
    <footer className="border-t bg-white py-4 mt-8">
      <div className="max-w-6xl mx-auto px-4 text-xs text-gray-500 flex justify-between items-center">
        <span>© {new Date().getFullYear()} FoodApp. All rights reserved.</span>
        <span className="hidden sm:inline">Powered by Digital Dhaba.</span>
      </div>
    </footer>
  );
}

