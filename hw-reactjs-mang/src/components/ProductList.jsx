import ProductItem from "./ProductItem";

export default function ProductList({
  productsData,
  setStateModal,
}) {
  return (
    <div className="row g-4">
      {productsData.map((product) => {
        return (
          <ProductItem
            key={product.id}
            product={product}
            setStateModal={setStateModal}
          />
        );
      })}
    </div>
  );
}