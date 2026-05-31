export default function ProductItem({
    product,
    setStateModal,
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
  
            <button
              className="btn btn-dark mt-auto view-btn"
              onClick={() => setStateModal(product)}
              data-bs-toggle="modal"
              data-bs-target="#productModal"
            >
              View Detail
            </button>
  
          </div>
        </div>
      </div>
    );
  }