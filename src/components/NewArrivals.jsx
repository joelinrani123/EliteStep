import ProductCard from "./ProductCard";
import boot7 from "../assets/boot7.jpg";
import boot5 from "../assets/boot5.jpg";
import boot8 from "../assets/boot8.jpg";

function NewArrivals(){
    return(
         <section className="new-arrivals">
            <h2>New Arrivals</h2>

    <div className="new-container">
        <ProductCard 
         className="product-dark"
         image={boot7}
         price="₹1500"
         description="Premium leather boots designed for everyday comfort and timeless style."
         />
        <ProductCard
         className="product-dark"
         image={boot5}
         price="₹1800"
         description="Stylish street-ready boots built for durability and modern fashion."
         />
        <ProductCard
         className="product-dark"
        image={boot8}
        price="₹2500"
        description="Tough outdoor boots made for adventure, grip, and all-day support."
        />

     </div>
      
        </section>

    )
}

export default NewArrivals