import { createTheme } from "@mui/material/styles";

const commonComponents = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        textTransform: "none",
        fontWeight: 600,
        fontSize: 14,
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
};

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#D4AF37", // auriu
      light: "#F0D060",
      dark: "#A68920",
      contrastText: "#000",
    },
    secondary: {
      main: "#B8A040",
      contrastText: "#000",
    },
    background: {
      default: "#0A0A0A",
      paper: "#141414",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#A0A0A0",
    },
    divider: "#2A2A2A",
    success: { main: "#22c55e" },
    error: { main: "#ef4444" },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: commonComponents,
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6B6B6B", // argintiu inchis
      light: "#9E9E9E",
      dark: "#424242",
      contrastText: "#fff",
    },
    secondary: {
      main: "#9E9E9E",
      contrastText: "#fff",
    },
    background: {
      default: "#F5F5F5",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#666666",
    },
    divider: "#E0E0E0",
    success: { main: "#16a34a" },
    error: { main: "#dc2626" },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: commonComponents,
});
