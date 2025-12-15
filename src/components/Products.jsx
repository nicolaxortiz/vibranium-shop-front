import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActionArea from "@mui/material/CardActionArea";
import aductor from "../assets/aductor.png";
import aductor2 from "../assets/aductor2.png";
import hammer from "../assets/hammer.png";
import jalon from "../assets/jalon.png";
import racks from "../assets/racks.png";
import "../styles/Products.css";

export default function Products({ setProduct, setOpenModal }) {
  const exampleProducts = [
    {
      id: 1,
      title: "Aductor Mixto",
      price: 1250000,
      description: `- Tubería estructural 100x50 2.5mm
      - Doble función
      - 80kg en peso
      - Ejes en acero inoxidable
      - Cojineria en cassata
      - Pintura electrostática`,
      image: [aductor, aductor2],
    },
    {
      id: 2,
      title: "Hammer Strength",
      price: 1500000,
      image: [hammer],
    },
    {
      id: 3,
      title: "Jalon Lat Pulldown",
      price: 1300000,
      image: [jalon],
    },
    {
      id: 4,
      title: "Racks de Pesas",
      price: 2000000,
      image: [racks],
    },
  ];
  return (
    <div className="products-container">
      <Grid container spacing={2}>
        {exampleProducts.map((product) => (
          <Grid item size={{ xs: 6, md: 4, lg: 3, xl: 2 }} key={product.id}>
            <Card sx={{ maxWidth: 345 }}>
              <CardActionArea
                onClick={() => {
                  setProduct(product);
                  setOpenModal(true);
                }}
              >
                <CardMedia
                  component="img"
                  image={product.image[0]}
                  alt={product.title}
                  className="img-product"
                />
                <CardContent>
                  <h2>{product.title}</h2>
                  <p>${product.price.toLocaleString("es-CO")}</p>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
