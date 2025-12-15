import React from "react";
import Grid from "@mui/material/Grid";
import FormControl from "@mui/material/FormControl";
import FilledInput from "@mui/material/FilledInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import { ThemeProvider } from "@mui/material";
import { theme } from "../assets/theme";

export default function Search() {
  return (
    <>
      <Grid container spacing={2}>
        <Grid
          size={{ xs: 12, md: 4, lg: 3, xl: 2 }}
          sx={{ padding: 2, paddingBottom: 0 }}
        >
          <ThemeProvider theme={theme}>
            <FormControl variant="filled" fullWidth>
              <InputLabel htmlFor="search-input" color="inputs">
                Buscar producto
              </InputLabel>
              <FilledInput
                id="search-input"
                type="text"
                size="small"
                color="inputs"
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton edge="end">
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                }
              />
            </FormControl>
          </ThemeProvider>
        </Grid>
      </Grid>
    </>
  );
}
