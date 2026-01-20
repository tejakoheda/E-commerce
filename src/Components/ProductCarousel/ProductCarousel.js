import Slider from "react-slick";

function ProductCarousel({ images }) {
  const settings = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 2,
  };
  return (
    <div className="slider-container w-50">
      <Slider {...settings}>
        {images.map((img) => {
          return (
            <div className="">
              <img src={img} width={"200px"} />
            </div>
          );
        })}
      </Slider>
    </div>
  );
}

export default ProductCarousel;
