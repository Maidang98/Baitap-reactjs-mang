export default function Cart({ 
    cart,
    increaseQuantity,
    decreaseQuantity,
    deleteItem, 
}) {
    const grandTotal = cart.reduce(
      (total, item) =>
        total + item.price * item.quantityCart,
      0
    );
  
    return (
      <div className="card shadow border-0">
  
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">
            <i className="bi bi-cart-plus me-2"></i>
            Add To Cart
          </h3>
        </div>
  
        <div className="card-body">
  
          {cart.length === 0 ? (
            <div className="text-center py-5">
              <h5>Your cart is empty</h5>
            </div>
          ) : (
            <>
              <table className="table table-hover align-middle">
  
                <thead className="table-dark">
                  <tr>
                    <th>Image</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
  
                <tbody>
  
                  {cart.map((item) => (
                    <tr key={item.id}>
  
                      <td>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-image"
                        />
                      </td>
  
                      <td>
                        <div className="fw-bold">
                          {item.name}
                        </div>
                      </td>
  
                      <td>
                        ${item.price.toLocaleString()}
                      </td>
  
                      <td>
                      <td>
                        <div className="d-flex align-items-center gap-2">

                            <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() =>
                                decreaseQuantity(item.id)
                            }
                            >
                            -
                            </button>

                            <span className="badge bg-primary fs-6">
                            {item.quantityCart}
                            </span>

                            <button
                            className="btn btn-outline-success btn-sm"
                            onClick={() =>
                                increaseQuantity(item.id)
                            }
                            >
                            +
                            </button>

                        </div>
                      </td>
                      </td>
  
                      <td className="fw-bold text-danger">
                        $
                        {(
                          item.price *
                          item.quantityCart
                        ).toLocaleString()}
                      </td>

                      <td>
                        <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteItem(item.id)}
                        >
                        🗑 Delete
                        </button>
                    </td>
  
                    </tr>
                  ))}
  
                </tbody>
  
              </table>
  
              <div className="text-end mt-4">
  
                <h4>
                  Grand Total:
                  <span className="text-danger ms-2">
                    ${grandTotal.toLocaleString()}
                  </span>
                </h4>
  
              </div>
            </>
          )}
  
        </div>
  
      </div>
    );
  }