import React from "react";
import "./Definition.css";

const Definitions = ({ meanings = [], word = "", category, error, darkMode = false, loading = false }) => {
  const renderDefinitions = () => {
    return meanings.map((mean, i) => (
      mean.meanings?.map((item, j) => (
        item.definitions?.map((def, k) => (
          <div
            key={`${i}-${j}-${k}`}
            className="singleMean"
            style={{ backgroundColor: darkMode ? "#1f2937" : "#fff", color: darkMode ? "#fff" : "#000" }}
          >
            <b>{def.definition}</b>
            <hr style={{ backgroundColor: darkMode ? "#fff" : "#000", width: "100%" }} />
            {def.example && (
              <div style={{ marginBottom: 8 }}>
                <b>Example: </b>
                <span>{def.example}</span>
              </div>
            )}
            {def.synonyms && def.synonyms.length > 0 && (
              <div>
                <b>Synonyms: </b>
                <span>{def.synonyms.join(", ")}</span>
              </div>
            )}
          </div>
        ))
      ))
    ));
  };

  return (
    <div className="meanings">
      {meanings[0] && word && category === "en" && (() => {
        const phonetics = meanings[0].phonetics || [];
        const audioObj = phonetics.find((p) => p && p.audio && p.audio.length > 0);
        const audioUrl = audioObj ? audioObj.audio : null;
        return audioUrl ? (
          <audio
            src={audioUrl}
            style={{ backgroundColor: darkMode ? "#333" : "#fff", borderRadius: 10 }}
            controls
          >
            Your browser does not support the audio element.
          </audio>
        ) : null;
      })()}

      {word === "" ? (
        <span className="subTitle">Start by typing a word in search</span>
      ) : loading ? (
        <span className="subTitle">Loading...</span>
      ) : error ? (
        <div className="subTitle">
          <b>{error.title ?? "Error"}</b>
          <div>{error.message ?? JSON.stringify(error)}</div>
        </div>
      ) : (
        renderDefinitions()
      )}
    </div>
  );
};

export default Definitions;
