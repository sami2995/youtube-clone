import { useState } from "react";

function SearchBar({ onFormSubmit }) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onFormSubmit(term);
  };

  return (
    <div className="p-3 bg-gray-200">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search YouTube..."
          className="p-2 w-full border rounded"
        />
      </form>
    </div>
  );
}

export default SearchBar;
