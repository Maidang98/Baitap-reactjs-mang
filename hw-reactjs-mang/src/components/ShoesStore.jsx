import { useState } from "react";

import data from "../data.json";

import ProductList from "./ProductList";
import ProductModal from "./ProductModal";

export default function ShoesStore() {
  const [productDetail, setProductDetail] = useState(null);

  const handleViewDetail = (product) => {
    setProductDetail(product);
  };

  const handleCloseModal = () => {
    setProductDetail(null);
  };


  return (
    <div className="container py-5">
      <h1 className="store-title">
        Shoes Shop
      </h1>

      <ProductList
        productsData={data}
        setStateModal={handleViewDetail}
      />

      <ProductModal product={productDetail} handleCloseModal={handleCloseModal}/>
    </div>
  );
}