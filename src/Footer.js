import React from "react";

export default function Footer() {
  return (
    <footer className="Dictionary">
      This project was coded by{" "}
      <a
        href="https://github.com/jesssanders"
        target="_blank"
        rel="noopener noreferrer"
      >
        Jess Sanders
      </a>
      , is{" "}
      <a
        href="https://github.com/jesssanders/react-dictionary-app"
        target="_blank"
        rel="noopener noreferrer"
      >
        open-sourced on GitHub
      </a>{" "}
      and{" "}
      <a
        href="https://jsanders-dictionary.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        hosted on Netlify
      </a>
    </footer>
  );
}
