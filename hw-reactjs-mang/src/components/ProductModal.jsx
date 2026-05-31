export default function ProductModal({product, handleCloseModal}) {
    if (!product) return null;
  
    return (
      <div
        className="modal fade"
        id="productModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
  
            <div className="modal-header">
              <h5 className="modal-title">
                Product Detail
              </h5>
  
              <button
                className="btn-close"
                data-bs-dismiss="modal" onClick={handleCloseModal}>
              </button>
            </div>
  
            <div className="modal-body">
  
              <div className="row">
  
                <div className="col-12 col-md-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                  />
                </div>
  
                <div className="col-12 col-md-7">
  
                  <h3>{product.name}</h3>
  
                  <h4 className="text-danger">
                  ${product.price.toLocaleString()}
                  </h4>
  
                  <p>
                    <strong>Số lượng:</strong>{" "}
                    {product.quantity}
                  </p>
  
                  <p>
                    <strong>Mô tả ngắn:</strong>
                  </p>
  
                  <p>
                    {product.shortDescription}
                  </p>
  
                  <p>
                    <strong>Chi tiết:</strong>
                  </p>
  
                  <p>
                    {product.description}
                  </p>
  
                </div>
  
              </div>
  
            </div>
          </div>
        </div>
      </div>
    );
  }