import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { darkTheme, lightTheme } from "./theme/theme";
import { Web3Provider } from "./context/Web3Context";
import Navbar from "./components/Navbar";
import WelcomePopup from "./components/WelcomePopup";
import Home from "./pages/Home";
import Listeaza from "./pages/Listeaza";
import ProduseleMele from "./pages/ProduseleMele";
import Admin from "./pages/Admin";

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [popupVazut, setPopupVazut] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <CssBaseline />
      <Web3Provider>
        <BrowserRouter>
          {!popupVazut && <WelcomePopup onClose={() => setPopupVazut(true)} />}
          <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listeaza" element={<Listeaza />} />
            <Route path="/produsele-mele" element={<ProduseleMele />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </BrowserRouter>
      </Web3Provider>
    </ThemeProvider>
  );
}
