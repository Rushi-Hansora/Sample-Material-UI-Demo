import React from "react";
import "./Header.css";
import TextField from "@mui/material/TextField";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import categories from "../../data/category";

const Header = ({ category, setCategory , word, setWord,darkMode}) => {
  const darkTheme = createTheme({
    palette: {
        primary: {
            main:darkMode ? '#fff' : '#000',
        },
      mode:darkMode ? "dark" : "light",
    },
  });

  const handleChange = (language) => {
    setCategory(language);
    setWord("");
  };


  return (
    <div className="header">
      <span className="title">{word ? word : "D-Book"}</span>
      <div className="input">
        <ThemeProvider theme={darkTheme}>
          <TextField
           className="search"
            label="Search a word"
            variant="standard"
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
          <TextField 
              className="select"
            select  
            label="language "
            variant="standard"
            value={category}
            onChange={(e) => handleChange(e.target.value)}
          >
            {categories.map((option) => (
              <MenuItem key={option.label} value={option.label}>
                {option.value}
              </MenuItem>
            ))}
          </TextField>
        </ThemeProvider>
      </div>
    </div>
  );
};

export default Header;
