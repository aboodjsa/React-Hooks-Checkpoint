import React from "react";

// Filter component used to filter movies by title and rating
const Filter = ({ setTitleFilter, setRateFilter }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Search by minimum rating"
        onChange={(e) => setRateFilter(e.target.value)}
      />
    </div>
  );
};

export default Filter;