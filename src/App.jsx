import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProduct } from '../redux/ApiSlice';
const ProductList = () => {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.apiSlice.data);
  const status = useSelector((state) => state.apiSlice.status);

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  if (status === 'loading') {
    return <div>Loading products...</div>;
  }

  if (status === 'failed') {
    return <div>Failed to load products.</div>;
  }

  return (
    <div>
      <h2>Product List</h2>
      {products && products.length > 0 ? (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.title} - ${product.price}
            </li>
          ))}
        </ul>
      ) : (
        <div>No products found.</div>
      )}
    </div>
  );
};

export default ProductList;
