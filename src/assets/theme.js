import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      light: "#e3f391ff",
      main: "#D4FF00",
      dark: "#A3C700",
      contrastText: "#000",
    },

    secondary: {
      light: "#3b3b3bff",
      main: "#313131ff",
      dark: "#252525ff",
      contrastText: "#fff",
    },

    inputs: {
      light: "#2c2c2cff",
      main: "#000000",
      dark: "#000000ff",
      contrastText: "#000",
    },

    pagination: {
      light: "#e3f391ff",
      main: "#e3f391ff",
      dark: "#e5fc73ff",
      contrastText: "#000",
    },
  },
});
