import Product from "./Product";
import "./ProductTab.css"

function ProductTab() {
  return (
    <div className="ProductTab">
      <Product name="Logitech MX Master" description="8000 DPI" specs="5 Programmable Buttons" idx={0}/>
      <Product name="Apple Pencil (2nd Gen)" description="intutive surface" specs="designed for iPad Pro" idx={1}/>
      <Product name="Zebronic Zeb-tranformer" description="designed for iPad Pro" specs="intutive surface" idx={2}/>
      <Product name="Portronics Toad 23" description="wireless" specs="optical orientation" idx={3}/>
    </div>
  );
}

export default ProductTab;
