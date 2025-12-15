import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  Paper,
  ThemeProvider,
  Box,
  Stack,
  Button,
} from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { theme } from "../assets/theme";

const formatPrice = (value) =>
  value.toLocaleString("es-CO", { minimumFractionDigits: 0 });

export default function ProductTable() {
  const cartExample = [
    {
      id: 1,
      title: "Aductor Mixto",
      price: 1250000,
      description:
        "- Tubería estructural 100x50 2.5mm\n      - Doble función\n      - 80kg en peso\n      - Ejes en acero inoxidable\n      - Cojineria en cassata\n      - Pintura electrostática",
      image: ["/src/assets/aductor.png", "/src/assets/aductor2.png"],
      quantity: 2,
    },
  ];

  const total = cartExample.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalConDescuento = total - 150000;

  return (
    <Box mt={4} mx={2}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Resumen de la cotización
      </h2>
      <TableContainer component={Paper} sx={{ border: "1px solid #222222ff" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "#1d1d1dffff" }}
              >
                CANTIDAD
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#1d1d1dffff" }}>
                DESCRIPCIÓN
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "#1d1d1dffff" }}
              >
                VALOR UNITARIO
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "#1d1d1dffff" }}
              >
                VALOR TOTAL
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {cartExample.map((item) => (
              <TableRow key={item.id}>
                <TableCell align="center">{item.quantity}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell align="center">${formatPrice(item.price)}</TableCell>
                <TableCell align="center">
                  ${formatPrice(item.price * item.quantity)}
                </TableCell>
              </TableRow>
            ))}

            {/* Fila de Total */}
            <TableRow>
              <TableCell colSpan={3} align="right">
                <strong>TOTAL</strong>
              </TableCell>
              <TableCell align="right">
                <strong>${formatPrice(total)}</strong>
              </TableCell>
            </TableRow>

            {/* Fila de Total con descuento */}
            <TableRow>
              <TableCell colSpan={3} align="right">
                <strong>TOTAL CON DESCUENTO</strong>
              </TableCell>
              <TableCell align="right">
                <strong>${formatPrice(totalConDescuento)}</strong>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Stack spacing={2} mt={4}>
        <ThemeProvider theme={theme}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ fontWeight: "600" }}
            onClick={() => {
              console.log(cart);
            }}
            endIcon={<ShareIcon />}
          >
            Compartir cotización
          </Button>

          <Button
            variant="contained"
            color="secondary"
            fullWidth
            sx={{ fontWeight: "600" }}
            onClick={() => {
              console.log(cart);
            }}
            endIcon={<FileDownloadIcon />}
          >
            Descargar cotización
          </Button>
        </ThemeProvider>
      </Stack>
    </Box>
  );
}
