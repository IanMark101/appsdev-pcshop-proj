

export default function ProductCard({product}) {
  function buttonHandle() {
    console.log(`You have purchased ${product.name} for $${product.price}`);
  }

  return(
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.price}$</p>
      <p>{product.description}</p>
      <button onClick={buttonHandle} className="Button">BUY</button>
    </div>
  );
}