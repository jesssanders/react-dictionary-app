import React, { useState } from "react";

export default function Dictionary() {
  const [searchValue, setSearchValue] = useState();

  function runSearch(event) {
    event.preventDefault();
    alert(`searching ${searchValue}`);
  }

  function handleSearchOnChange(event) {
    setSearchValue(event.target.value);
  }

  return (
    <div className="Dictionary">
      <form onSubmit={runSearch}>
        <input type="search" onChange={handleSearchOnChange} />
        <input type="submit" />
      </form>
    </div>
  );
}
