import React from "react";
import { Modal, Box, Button, Stack, IconButton } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "../assets/theme";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../styles/ProductModal.css";

export default function ProductModal({
  open,
  handleClose,
  product,
  onAddToCart,
}) {
  const [quantity, setQuantity] = React.useState(1);
  const [img, setImg] = React.useState(0);

  const handleQuantity = (operator) => {
    if (operator === "+") {
      setQuantity((prevQuantity) => prevQuantity + 1);
    } else if (operator === "-" && quantity > 1) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };

  const handleImage = (option) => {
    if (option === "prev") {
      if (img > 0) {
        setImg((previousImg) => previousImg - 1);
      }
    } else if (option === "next") {
      if (img < product?.image.length - 1) {
        setImg((previousImg) => previousImg + 1);
      }
    }
  };

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart({ ...product, quantity });
    setQuantity(1);
    handleClose();
  };

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: 300, sm: 400 },
    bgcolor: "#f4f4f4",
    color: "#000",
    borderRadius: 2,
    boxShadow: 24,
    p: 4,
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        handleClose();
        setImg(0);
        setQuantity(1);
      }}
      aria-labelledby="product-modal-title"
      aria-describedby="product-modal-description"
    >
      <Box sx={modalStyle}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2>{product?.title}</h2>

          <IconButton onClick={handleClose} sx={{ color: "#000" }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <div className="img-product">
          <div className="left-arrow">
            <ArrowBackIcon onClick={() => handleImage("prev")} />
          </div>
          <div className="right-arrow">
            <ArrowForwardIcon onClick={() => handleImage("next")} />
          </div>
          <img
            src={product.image[img]}
            alt={product.title}
            style={{
              width: "100%",
              borderRadius: "8px",
              marginBottom: "16px",
              marginTop: "16px",
            }}
          />
        </div>

        {product.description
          .split("\n")
          .filter((line) => line.trim() !== "")
          .map((line, index) => (
            <p key={index}>{line}</p>
          ))}

        <Stack
          direction="row"
          spacing={2}
          sx={{ mt: 2, display: "flex", alignItems: "center" }}
        >
          <p style={{ fontWeight: 600 }}>Cantidad:</p>
          <div className="quantity-box">
            <div
              className="quantity-controler"
              onClick={() => handleQuantity("-")}
            >
              -
            </div>
            <input
              type="number"
              min={1}
              max={2}
              value={quantity}
              readOnly
              className="quantity-input"
            />
            <div
              className="quantity-controler"
              onClick={() => handleQuantity("+")}
            >
              +
            </div>
          </div>
        </Stack>

        <ThemeProvider theme={theme}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, fontWeight: "600" }}
            onClick={handleAdd}
          >
            Agregar al carrito
          </Button>
        </ThemeProvider>
      </Box>
    </Modal>
  );
}
