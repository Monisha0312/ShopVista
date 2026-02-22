import React, { useState, useEffect } from "react";
import axios from "axios";

function Product() {
const [state, setstate] = useState();

useEffect(() => {
    axios.get("https://fakestoreapi.com/products");
    .then ((res)=>{
        console.log(res)
    })
    return () => {};
}, []);
return <div></div>;
}

export default Product;
