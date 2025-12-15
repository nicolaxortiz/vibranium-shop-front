import React from "react";
import Header from "../components/Header";
import Products from "../components/Products";
import Search from "../components/Search";
import ProductPages from "../components/ProductPages";
import Footer from "../components/Footer";
import ShoppingCart from "../components/ShoppingCart";
import ProductModal from "../components/ProductModal";

export default function Main() {
  const [open, setOpen] = React.useState(false);
  const [product, setProduct] = React.useState(null);
  const [openModal, setOpenModal] = React.useState(false);
  const [cart, setCart] = React.useState([]);

  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((p) => p.id === item.id);
      if (existingItem) {
        return prevCart.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p
        );
      }
      return [...prevCart, { ...item, quantity: item.quantity }];
    });
  };

  return (
    <>
      <Header setOpen={setOpen} productCount={cart.length} />
      <ShoppingCart
        open={open}
        setOpen={setOpen}
        cart={cart}
        setCart={setCart}
      />
      <Search />
      <Products setProduct={setProduct} setOpenModal={setOpenModal} />
      <ProductModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        product={product}
        onAddToCart={(newProduct) => handleAddToCart(newProduct)}
      />
      <ProductPages />
      <Footer />
    </>
  );
}
