import React from "react";
"use client";
import ProductCard from "./smooth/product-card";
import { productImages } from "./smooth-data/products";
const [sneaker, headphones] = productImages;
const products = [
  {
    badge: "Sale",
    image: sneaker.src,
    originalPrice: 179,
    price: 129,
    rating: 4.5,
    title: sneaker.title
  },
  {
    badge: "New",
    image: headphones.src,
    price: 89,
    rating: 5,
    title: headphones.title
  }
];
function ProductCardDemo() {
  return <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-4">
      {products.map((product) => <ProductCard key={product.title} {...product} />)}
    </div>;
}
export {
  ProductCardDemo as default
};
