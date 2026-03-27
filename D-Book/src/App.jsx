import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import Container from "@mui/material/Container";
import Headers from "./components/Header/Header";
import Definitions from "./components/Definitions/Definitions";
import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import { grey } from "@mui/material/colors";

function App() {
  const [word, setWord] = useState("");
  const [meanings, setMeaning] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("en");
  const [darkMode, setDarkMode] = useState(false);

  const DarkMode = styled(Switch)(({ theme }) => ({
    "& .MuiSwitch-switchBase": {
      color: grey[300],
      "&.Mui-checked": {
        color: grey[500],
      },
      "&.Mui-checked + .MuiSwitch-track": {
        backgroundColor: grey[500],
      },
    },
  }));

  const dictinoryApi = async (signal) => {
    try {
      setLoading(true);
      const q = word.trim().toLowerCase();
      const { data } = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/${category}/${q}`,
        { signal }
      );
      setMeaning(data);
      setError(null);
    } catch (err) {
      // ignore aborts
      if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
      console.error(err?.response?.data ?? err.message ?? err);
      setMeaning([]);
      setError(err?.response?.data ?? { message: err.message });
    } finally {
      setLoading(false);
      console.log("api call completed");
    }
  };
  console.log(meanings);
  useEffect(() => {
    const controller = new AbortController();
    const handler = setTimeout(() => {
      const q = word.trim();
      if (!q || q.length < 2) {
        // avoid querying API for empty or very short partial inputs
        setMeaning([]);
        setError(null);
        return;
      }
      dictinoryApi(controller.signal);
    }, 500);

    return () => {
      clearTimeout(handler);
      controller.abort();
    };
  }, [word, category]);

  return (
    <>
      <div
        className="App"
        style={{
          height: "100vh",
          backgroundColor: darkMode ? "#333" : "#f0f0f0",
          color: darkMode ? "#fff" : "#000",
          transition: "all 0.5s linear",
        }}
      >
        <Container
          maxWidth="md"
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{ position: "absolute", top: 0, right: 15, paddingTop: 15 }}
          >
            <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
            <DarkMode
              checked={darkMode}
              onChange={(e) => setDarkMode(!darkMode)}
            />
          </div>
          <Headers
            category={category}
            setCategory={setCategory}
            word={word}
            setWord={setWord}
            darkMode={darkMode}
          />
          {meanings && (
            <Definitions
              meanings={meanings}
              word={word}
              category={category}
              darkMode={darkMode}
              error={error}
              loading={loading}
            />
          )}
        </Container>
      </div>
    </>
  );
}

export default App;
