import React from "react";
import { ShoppingCart } from "lucide-react";
import logo from "../assets/logo_vibranium.png";
import Badge from "@mui/material/Badge";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "../assets/theme";
import "../styles/Header.css";

export default function Header({ setOpen, productCount }) {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Vibranium Fitness Logo" className="logo" />
      </div>

      <div className="cart-icon">
        <ThemeProvider theme={theme}>
          <Badge badgeContent={productCount} color="primary">
            <ShoppingCart size={28} onClick={() => setOpen(true)} />
          </Badge>
        </ThemeProvider>
      </div>
    </header>
  );
}
