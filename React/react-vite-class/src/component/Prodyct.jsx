import React from "react";

function Product({ Pname, price, Feature }) {
  let isDescount = price > 3000;
  let styles = { 
    backgroundColor: isDescount ? "pink" : "blue",
    width: "300px",
    padding: "23px",
    borderRadius: "20px"
  };
  return (
  <div className="product" style={styles}>

    <h3>{Pname}</h3>
    <h4>{price}</h4>
    {isDescount ? <p>discount of 10% </p> : <p>discount of 0%</p> }
    <h5>{Feature}</h5>
  </div>
  );
}

export default Product;
