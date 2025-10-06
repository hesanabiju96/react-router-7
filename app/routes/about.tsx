export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 p-8 bg-gradient-to-br from-purple-50 to-pink-100 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-purple-700 mb-2">About Us</h2>
      <p className="text-lg text-gray-700 max-w-xl text-center">
        Welcome to our React Router v7 demo app! This project showcases modern
        navigation, nested routes, and a beautiful UI using Tailwind CSS. Explore
        the pages to see how routing works seamlessly.
      </p>
    </div>
  );
}
