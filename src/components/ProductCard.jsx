

function ProductCard({image,price,description}){
    return(
        <div className="product-card">
            <img src={image} alt="boot" />
             <h4>Price:{price} </h4>
              <p>{description}</p>
             <button>Add</button>
        </div>
    )
}

export default ProductCard