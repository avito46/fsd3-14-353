import { useState,useEffect } from "react"


const products=()=>{
    const{products,setProducts}=useState([])
    const loadProducts=async()=>{
        try{
            const res=await fetch("https://dummyjson.com/products")
            const data=await res.json();
            setProducts(data)
            console.log(data.products)
        }
        catch(error)
        {
            console.log("Error:",error)
        }
    }
    useEffect(()=>{
        loadProducts()
    },[])
    return <><h1>Total {products.total}Products{}</h1></>
}
export default products