import ProductCard from "./component/ProductCard.jsx";
import './style.css'
export default function App() {
  const products = [
    {
      image: "./public/motherboard.jpg",
      name: "Gaming Motherboard",
      price: 129.99,
      description: "High-performance motherboard for gaming and overclocking.",
    },
    {
      image: "./public/graphics card.jpg",
      name: "Graphics Card",
      price: 499.99,
      description: "Powerful GPU for 4K gaming and video rendering.",
    },
    {
      image: "./public/ssd.jpg",
      name: "SSD 1TB",
      price: 99.99,
      description: "Fast and reliable 1TB solid-state drive for storage.",
    },
    {
      image: "./public/ram.jpg",
      name: "Gaming RAM 16GB",
      price: 79.99,
      description: "High-speed 16GB DDR4 RAM for smooth multitasking.",
    },
    {
      image: "./public/powersupply.jpg",
      name: "Power Supply 750W",
      price: 89.99,
      description: "Efficient and durable 750W PSU for gaming rigs.",
    },
    {
      image: "./public/cpu cooler.jpg",
      name: "CPU Cooler",
      price: 59.99,
      description: "Quiet and efficient cooling solution for your processor.",
    },
  ]
  return (
    <div> 
     <header className="items-header">
  <div className="header-left">
    <img 
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEQp1ew8kHp7CmS7R7fL--6gXsTc_JqDKfFw&s" 
      alt="Shop Logo" 
      className="shop-logo" 
    />
    <h1>ONLINE SELLING COMPUTER😍💯</h1>
  </div>
  <div className="header-right">
  </div>
</header>
      <div className="product-list">
      {products.map((product, index) => (
        <ProductCard key = {index} product={product}/>
      ))}
    </div>
    </div>
  )
}