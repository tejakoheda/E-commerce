import "./Product.css";
import { useState } from "react";
import ProductCarousel from "../../Components/ProductCarousel/ProductCarousel";

const Product = () => {
  const [product, setProduct] = useState({
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp",
    ],
  });
  return (
    <>
      <div className="ProductPage d-flex">
        <div className="productImagesDiv halfDiv">
          <ProductCarousel images={product.images} />
        </div>
        <div className="productInfoDiv halfDiv">right</div>
      </div>
    </>
  );
};

export default Product;
