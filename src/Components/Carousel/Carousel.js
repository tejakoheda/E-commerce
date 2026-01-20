import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Carousel() {
  var settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 500,
  };
  return (
    <Slider {...settings}>
      <div>
        <img
          src="https://www.shutterstock.com/image-photo/beautiful-young-woman-shopping-bags-260nw-2704745735.jpg"
          alt=""
          height={"700px"}
          width={"100%"}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      <div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDJGw6eQq5pyZhT6tKkiJwYM0GfLD0TUlpHw&s"
          alt=""
          height={"700px"}
          width={"100%"}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>
    </Slider>
  );
}
