import React, { useEffect, useState } from "react";
import "./DarkMode.css";
import Sun from "../../assets/Sun.svg";
import Moon from "../../assets/Moon.svg";

const DarkMode = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("selectedTheme") || "dark"
  );

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("selectedTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const checked = theme === "dark";

  return (
    <div className="dark_mode">
      <input
        id="darkmode-toggle"
        type="checkbox"
        className="dark_mode_input"
        checked={checked}
        onChange={toggleTheme}
      />
      <label htmlFor="darkmode-toggle" className="dark_mode_label">
        <span className="dark_mode_ball" />
        <img src={Sun} alt="sun icon" className="dark_mode_icon sun_icon" />
        <img src={Moon} alt="moon icon" className="dark_mode_icon moon_icon" />
      </label>
    </div>
  );
};

export default DarkMode;