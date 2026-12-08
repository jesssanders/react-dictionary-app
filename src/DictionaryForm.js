import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import DictionaryResults from "./DictionaryResults";

export default function Dictionary() {
  const [searchValue, setSearchValue] = useState(undefined);
  const [dictionaryData, setDictionaryData] = useState(undefined);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // on submit of the form, runs the API call to get the dictionary data
  function runSearch(event) {
    event.preventDefault();
    console.log("searchValue", searchValue);
    if (searchValue === undefined || searchValue === "") {
      setError("Cannot search for a blank value.");
      setDictionaryData(undefined);
      return;
    }
    setLoading(true);
    setError("");
    setDictionaryData(undefined);
    // API Documentation: https://dictionaryapi.dev/
    let apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${searchValue}`;

    axios
      .get(apiUrl)
      .then(displayResponse)
      .catch((err) => {
        setError("No definition was found. Please try another word.");
        setLoading(false);
        console.log("Error:", err);
      });
  }

  // sets the dictionary data once API call has completed.
  function displayResponse(response) {
    console.log(response.data);
    setDictionaryData(response.data);
    setLoading(false);
  }

  // keeps searchValue up to date so when runSearch is triggered, it searches for the correct word.
  function handleSearchOnChange(event) {
    setSearchValue(event.target.value);
  }

  return (
    <div className="Dictionary">
      <h2>Dictionary</h2>
      <form onSubmit={runSearch}>
        <input
          type="search"
          onChange={handleSearchOnChange}
          className="searchBox"
          placeholder="Search for a word..."
        />
        <input type="submit" className="submitButton" value="🔎 Search" />
      </form>
      {error && <div>{error}</div>}
      {loading && <div>Loading...</div>}

      <DictionaryResults dictionaryData={dictionaryData} />
    </div>
  );
}
