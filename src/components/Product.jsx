
import useFetch from "../hooks/useFatch";

const Product = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading){
    return <h2>Loading...</h2>;
  } 
  if (error){
    return <h2>Error: {error}</h2>
  } 

  return (
    <div>
      <h1>All Products</h1>

      {data &&
        data.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              margin: "20px",
              borderRadius: "10px",
            }}
          >
            <img
              src={product.images[0]}
              alt={product.title}
              width="200"
            />
            <h2>Title: {product.title}</h2>
            <p>ID{product.id}</p>
            <p>Slug:{product.slug}</p>
            <p>Price: ${product.price}</p>
            <p>Description: {product.description}</p>
            <h3>Category</h3>
            <p>Category ID: {product.category.id}</p>
            <p>Category Name:{product.category.name}</p>
            <p>Category Slug: {product.category.slug}</p>
            <p>Created At: {product.creationAt}</p>
            <p>Updated At: {product.updatedAt}</p>
          </div>
        ))}
    </div>
  );
};

export default Product;