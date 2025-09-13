import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold">Tourist Safety</h1>
      <nav className="space-x-4">
        <Link to="/" className="hover:underline hover:text-gray-200">Home</Link>
        <Link to="/alerts" className="hover:underline hover:text-gray-200">Alerts</Link>
      </nav>
    </header>
  );
}
