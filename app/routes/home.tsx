import { Link } from "react-router";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-indigo-700 text-white py-6 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">React Router v7</h1>
        <nav className="flex flex-wrap gap-20 justify-center">
          <Link className="py-2 rounded bg-indigo-600 hover:bg-indigo-800 text-center" to="/">Home</Link>
          <Link className="py-2 rounded bg-blue-500 hover:bg-blue-700 text-center" to="/about">About</Link>
          <Link className="py-2 rounded bg-green-500 hover:bg-green-700 text-center" to="/dashboard">Dashboard</Link>
          <Link className="py-2 rounded bg-pink-500 hover:bg-pink-700 text-center" to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center border p-8 rounded shadow-sm">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">Welcome</h2>
          <p className="text-gray-700">
            Navigate using the menu above to explore features of React Router v7.
          </p>
        </div>
      </main>

      <footer className="bg-indigo-800 text-indigo-100 text-center text-sm py-3">
        &copy; {new Date().getFullYear()} React Router Demo
      </footer>
    </div>
  );
}
