export default function ProductItem({
    product,
    setStateModal,
    addToCart,
  }) {
    return (
      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card shoe-card">
  
          <img
            src={product.image}
            alt={product.name}
            className="shoe-image"
          />
  
          <div className="card-body d-flex flex-column">
  
            <h5 className="shoe-name">
              {product.name}
            </h5>
  
            <p className="shoe-price">
              ${product.price}
            </p>
  
            <div className="mt-auto">

                <button
                  className="btn btn-success w-100 mb-2"
                  onClick={() => addToCart(product)}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  Add To Cart
                </button>

                <button
                  className="btn btn-dark w-100"
                  onClick={() => setStateModal(product)}
                  data-bs-toggle="modal"
                  data-bs-target="#productModal"
                >
                  View Detail
                </button>

              </div>
                
          </div>
        </div>
      </div>
    );
  }