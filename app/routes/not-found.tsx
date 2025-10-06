export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 p-8 bg-gradient-to-br from-red-50 to-pink-100 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-red-700 mb-2">404 - Page Not Found</h2>
      <p className="text-lg text-gray-700">Sorry, the page you are looking for does not exist.</p>
    </div>
  );
}
