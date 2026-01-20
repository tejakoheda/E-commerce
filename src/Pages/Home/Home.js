import "./Home.css";
import Carousel from "../../Components/Carousel/Carousel";
import CategoryCard from "../../Components/CategooryCard";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../../Components/ProductCard";
const Home = () => {
  const [storeProducts, setStoreProducts] = useState([]);
  useEffect(() => {
    async function GetProducts() {
      // let k = await axios.get("http://dummyjson.com/products");

      let k = await axios.get("http://dummyjson.com/products?limit=15");
      console.log(k.data.products);
      setStoreProducts(k.data.products);
    }
    GetProducts();
  }, []);
  return (
    <>
      <Carousel />
      <div>
        <h1>catagories</h1>
        <div className="d-flex justify-content-center column-gap-3">
          <CategoryCard fileName={"men.jpg"} categoryName={"Men"} />
          <CategoryCard fileName={"watches.jpg"} categoryName={"Watches"} />
          <CategoryCard fileName={"Footwear.jpg"} categoryName={"Footwear"} />
          <CategoryCard
            fileName={"Accesories.jpg"}
            categoryName={"Accesories"}
          />
        </div>
        <div>
          <h1>Products</h1>
          <div className="d-flex justify-content-center column-gap-3  row-gap-2 flex-wrap ">
            {storeProducts &&
              storeProducts.length > 1 &&
              storeProducts.map((product) => {
                return <ProductCard product={product} />;
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
