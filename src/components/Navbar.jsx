import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleInput = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-lg px-6 py-4 flex items-center justify-between">
      <h1 className="text-3xl font-bold text-red-500 tracking-wide">
        FLIX<span className="text-white">VERSE</span>
      </h1>

      <input
        type="text"
        value={query}
        onChange={handleInput}
        placeholder="Search movies..."
        className="px-4 py-2 rounded bg-gray-800 text-white w-64 outline-none focus:ring-2 focus:ring-red-500"
      />
    </nav>
  );
}
