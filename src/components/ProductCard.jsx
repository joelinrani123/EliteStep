

function ProductCard({image,price,description,className}){
    return(
        <div className={`product-card ${className}`}>
            <img src={image} alt="boot" />
             <h4>Price:{price} </h4>
              <p>{description}</p>
             <button>Add</button>
        </div>
    )
}

export default ProductCard