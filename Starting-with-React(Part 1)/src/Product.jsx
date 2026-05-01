import "./Product.css"
import Price from "./Price";
function Product({name,description,specs,idx}){
    let oldprice = ["12,495","11,900","1,599","599"];
    let newprice = ["8,999","9,199","899","278"]
    return(
        <div className="Product">
            <h3>{name}</h3>
            <h4>{description}</h4>
            <h4>{specs}</h4>
            <Price oldprice={oldprice[idx]} newprice={newprice[idx]}/>
        </div>
    )
}

export default Product;