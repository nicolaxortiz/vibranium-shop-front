import React from "react";
import {
  Drawer,
  Stack,
  Card,
  CardContent,
  CardMedia,
  Box,
  IconButton,
  Divider,
  Button,
  ThemeProvider,
} from "@mui/material";
import { theme } from "../assets/theme";
import CloseIcon from "@mui/icons-material/Close";

export default function ShoppingCart({ open, setOpen, cart, setCart }) {
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleDeleteItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <>
      <Drawer
        open={open}
        onClose={toggleDrawer(false)}
        anchor="right"
        slotProps={{
          paper: { sx: { backgroundColor: "#f4f4f4" } },
        }}
      >
        <Box
          sx={{
            width: { xs: 300, sm: 400 },
            display: "flex",
            flexDirection: "column",
            color: "#000",
            p: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2>Carrito de compras</h2>

            <IconButton onClick={toggleDrawer(false)} sx={{ color: "#000" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ my: 2, borderColor: "#333" }} />

          {cart.length === 0 ? (
            <Box sx={{ textAlign: "center" }}>
              <p style={{ color: "#8a8a8aff" }}>Tu carrito está vacío</p>
            </Box>
          ) : (
            <Stack spacing={2} sx={{ flexGrow: 1, overflowY: "auto" }}>
              {cart.map((item) => (
                <Card key={item.id} sx={{ display: "flex" }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <CardContent>
                      <h3>{item.title}</h3>
                      <p>Cantidad: {item.quantity}</p>
                      <p style={{ color: "#8a8a8aff" }}>
                        ${(item.price * item.quantity).toLocaleString("es-CO")}
                      </p>
                      <p
                        style={{
                          color: "#8a8a8aff",
                          fontSize: "12px",
                          marginTop: "20px",
                          cursor: "pointer",
                          width: "fit-content",
                        }}
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        Eliminar
                      </p>
                    </CardContent>
                  </Box>
                  <CardMedia
                    sx={{ width: 100, borderRadius: 1 }}
                    component="img"
                    image={item.image[0]}
                    alt={item.title}
                  />
                </Card>
              ))}
            </Stack>
          )}

          <Box sx={{ mt: 3 }}>
            <Divider sx={{ mb: 2, borderColor: "#333" }} />
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <p>Total:</p>
              <p style={{ fontWeight: "600" }}>
                ${total.toLocaleString("es-CO")}
              </p>
            </Box>
            <ThemeProvider theme={theme}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ fontWeight: "600" }}
                onClick={() => {
                  console.log(cart);
                }}
              >
                Finalizar cotización
              </Button>
            </ThemeProvider>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
