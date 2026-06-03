import { useState } from "react";

import data from "../data.json";

import ProductList from "./ProductList";
import ProductModal from "./ProductModal";

import Cart from "./Cart";

export default function ShoesStore() {
  const [productDetail, setProductDetail] = useState(null);

  const [cart, setCart] = useState([]);
  const [activePage, setActivePage] = useState("home");

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantityCart,
    0
  );

  const handleViewDetail = (product) => {
    setProductDetail(product);
  };

  const handleCloseModal = () => {
    setProductDetail(null);
  };

  const handleAddToCart = (product) => {
    const newCart = [...cart];
  
    const index = newCart.findIndex(
      (item) => item.id === product.id
    );
  
    if (index !== -1) {
      newCart[index].quantityCart += 1;
    } else {
      newCart.push({
        ...product,
        quantityCart: 1,
      });
    }
  
    setCart(newCart);
  };

  const increaseQuantity = (id) => {
    const newCart = [...cart];
  
    const index = newCart.findIndex(
      (item) => item.id === id
    );
  
    if (index !== -1) {
      newCart[index].quantityCart += 1;
    }
  
    setCart(newCart);
  };
  const decreaseQuantity = (id) => {
    const newCart = [...cart];
  
    const index = newCart.findIndex(
      (item) => item.id === id
    );
  
    if (index !== -1) {
      if (newCart[index].quantityCart === 1) {
        newCart.splice(index, 1);
      } else {
        newCart[index].quantityCart -= 1;
      }
    }
  
    setCart(newCart);
  };

  const deleteItem = (id) => {
    const newCart = cart.filter(
      (item) => item.id !== id
    );
  
    setCart(newCart);
  };

  return (
    <div className="container py-5">
      <h1 className="store-title">
        Shoes Shop
      </h1>
  
      <div className="row">
  
        <div className="col-md-2">
  
          <div className="list-group">
  
            <button
              className={`list-group-item ${
                activePage === "home" ? "active-menu" : ""
              }`}
              onClick={() => setActivePage("home")}
            >
              Home
            </button>
  
            <button
              className={`list-group-item ${
                activePage === "shop" ? "active-menu" : ""
              }`}
              onClick={() => setActivePage("shop")}
            >
              Shop ({totalQuantity})
            </button>
  
          </div>
  
        </div>
  
        <div className="col-md-10">
  
          {activePage === "home" ? (
            <ProductList
              productsData={data}
              setStateModal={handleViewDetail}
              addToCart={handleAddToCart}
            />
          ) : (
            <Cart
                cart={cart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                deleteItem={deleteItem}
            />
          )}
  
        </div>
  
      </div>
  
      <ProductModal
        product={productDetail}
        handleCloseModal={handleCloseModal}
      />
  
    </div>
  );
}

