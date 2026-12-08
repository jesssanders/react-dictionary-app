import React from "react";
import "./App.css";

export default function DictionaryResults(props) {
  return (
    <div>
      {/* If there is data to display: */}
      {props.dictionaryData && (
        <section className="results">
          {props.dictionaryData.map((data, dataIndex) => {
            return (
              <span key={dataIndex}>
                {data.meanings.map((meanings, meaningIndex) => {
                  return (
                    <div key={meaningIndex}>
                      <div>
                        {/* word */}
                        <span className="word">{data.word.toLowerCase()}</span>
                        {/* show part of word (noun/verb/ajective etc) */}
                        <div>
                          <span className="partOfSpeech">
                            {meanings.partOfSpeech}
                          </span>
                          {data.phonetic && (
                            <span className="phonetic">
                              {" "}
                              - pronounced {data.phonetic}
                            </span>
                          )}
                        </div>
                      </div>
                      <hr className="hr" />
                      {meanings.definitions.map((defs, defIndex) => {
                        return (
                          <div key={defIndex}>
                            <span className="defNumber">{defIndex + 1}. </span>
                            <span className="definition">
                              {defs.definition}{" "}
                            </span>
                            {defs.example && (
                              <span className="example">
                                Example: {defs.example}
                              </span>
                            )}
                          </div>
                        );
                      })}
                      <div style={{ marginBottom: "15px" }}></div>
                      {/* {(meanings.synonyms.length !== 0 ||
                        meanings.antonyms.length !== 0) && (
                            <hr className="hr" />
                            )} */}
                      {meanings.synonyms.length !== 0 && (
                        <span>
                          <span className="synonymsLabel">Synonyms: </span>
                          <span className="synonymsList">
                            {meanings.synonyms.join(", ")}
                          </span>{" "}
                        </span>
                      )}
                      {meanings.antonyms.length !== 0 && (
                        <span>
                          <span className="synonymsLabel">Antonyms: </span>
                          <span className="synonymsList">
                            {meanings.antonyms.join(", ")}
                          </span>
                        </span>
                      )}
                      <hr
                        className="hr"
                        style={{ borderTop: "1px solid #9b84d3" }}
                      />
                    </div>
                  );
                })}
              </span>
            );
          })}
        </section>
      )}
    </div>
  );
}
