import React from "react";
import Box from "@mui/material/Box";
import Pagination from "@mui/material/Pagination";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "../assets/theme";

export default function ProductPages() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
      <ThemeProvider theme={theme}>
        <Pagination count={5} color="pagination" />
      </ThemeProvider>
    </Box>
  );
}
