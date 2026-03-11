import ProductCard from "./ProductCard";
import boot1 from "../assets/boot1.png";
import boot3 from "../assets/boot3.png";
import boot4 from "../assets/boot4.jpg";

function FeaturedCollection(){
    return(
        <section className="featured-collection">
            <h2>Featured Collection</h2>

    <div className="product-container">
        <ProductCard 
        className="product-light"
         image={boot1}
         price="₹1500"
         description="Premium leather boots designed for everyday comfort and timeless style."
         />
        <ProductCard
        className="product-light"
         image={boot3}
         price="₹1800"
         description="Stylish street-ready boots built for durability and modern fashion."
         />
        <ProductCard
        className="product-light"
        image={boot4}
        price="₹2500"
        description="Tough outdoor boots made for adventure, grip, and all-day support."
        />

     </div>
      
        </section>
    )
}

export default FeaturedCollection