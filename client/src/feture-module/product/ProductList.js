// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchProductList, deleteProduct, saveProduct } from "../../core/data/redux/action/product/productActions";

// const ProductList = () => {
//     const dispatch = useDispatch();
//     const { productList, loading } = useSelector( state => state.product );

//     const [ form, setForm ] = useState( { name: "", price: "", description: "", image: "", _id: null } );

//     useEffect( () => {
//         dispatch( fetchProductList() );
//     }, [ dispatch ] );

//     const handleSubmit = e => {
//         e.preventDefault();
//         dispatch( saveProduct( form ) ).then( () => {
//             setForm( { name: "", price: "", description: "", image: "", _id: null } );
//         } );
//     };

//     const handleEdit = product => {
//         setForm( product );
//     };

//     return (
//         <div>
//             <h2>Product List</h2>

//             {/* Form for Create/Edit */ }
//             <form onSubmit={ handleSubmit }>
//                 <input
//                     placeholder="Name"
//                     value={ form.name }
//                     onChange={ e => setForm( { ...form, name: e.target.value } ) }
//                 />
//                 <input
//                     placeholder="Price"
//                     type="number"
//                     value={ form.price }
//                     onChange={ e => setForm( { ...form, price: e.target.value } ) }
//                 />
//                 <input
//                     placeholder="Description"
//                     value={ form.description }
//                     onChange={ e => setForm( { ...form, description: e.target.value } ) }
//                 />
//                 <input
//                     placeholder="Image URL"
//                     value={ form.image }
//                     onChange={ e => setForm( { ...form, image: e.target.value } ) }
//                 />
//                 <button type="submit">{ form._id ? "Update" : "Create" } Product</button>
//             </form>

//             {/* Product List */ }
//             { loading && <p>Loading...</p> }
//             { !loading &&
//                 productList.map( product => (
//                     <div key={ product._id } style={ { border: "1px solid #ccc", margin: "5px", padding: "5px" } }>
//                         <h4>{ product.name }</h4>
//                         <p>Price: { product.price }</p>
//                         <p>{ product.description }</p>
//                         { product.image && <img src={ product.image } alt="" style={ { width: "100px" } } /> }
//                         <button onClick={ () => handleEdit( product ) }>Edit</button>
//                         <button onClick={ () => dispatch( deleteProduct( product._id ) ) }>Delete</button>
//                     </div>
//                 ) ) }
//         </div>
//     );
// };

// export default ProductList;


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductList,
  deleteProduct,
  saveProduct,
} from "../../core/data/redux/action/product/productActions";
import "../../style/Product.css"
import { addToCart } from "../../core/data/redux/slices/product/cart/cartSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const { productList, loading } = useSelector((state) => state.product);
 const { cartItems } = useSelector((state) => state.productCart);

  const [form, setForm] = useState({ name: "", price: "", description: "", image: "", _id: null });

  useEffect(() => {
    dispatch(fetchProductList());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(saveProduct(form)).then(() => {
      setForm({ name: "", price: "", description: "", image: "", _id: null });
    });
  };

  const handleEdit = (product) => setForm(product);

  return (
    <div className="product-container">
      <h2>Products</h2>

      {/* ===== Form ===== */}
      <form className="product-form" onSubmit={handleSubmit}>
        <h3>{form._id ? "Edit Product" : "Add Product"}</h3>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <button type="submit" className="btn-submit">{form._id ? "Update" : "Create"} Product</button>
      </form>

      {/* ===== Product Table ===== */}
      <h3>Product List</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {productList.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.description}</td>
                <td>
                  {product.image && <img src={product.image} alt="" className="product-img" />}
                </td>
                <td>
                  <button onClick={() => handleEdit(product)} className="btn-edit">Edit</button>
                  <button onClick={() => dispatch(deleteProduct(product._id))} className="btn-delete">Delete</button>
                  <button onClick={() => dispatch(addToCart(product))} className="btn-cart">Add to Cart</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ===== Cart Info ===== */}
      <div className="cart-info">
        <h3>Cart ({cartItems.length})</h3>
        <ul>
          {cartItems.map((item) => (
            <li key={item._id}>{item.name} x {item.qty}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductList;
