import Card from "react-bootstrap/Card";

function CategoryCard({ fileName, categoryName }) {
  return (
    <Card className=" text-white" style={{ width: "200px", height: "200px" }}>
      <Card.Img
        src={`${fileName}`}
        alt="Card image"
        height={"200px"}
        width={"100%"}
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <Card.ImgOverlay
        style={{
          textAlign: "center",
          background: "rgba(0, 0, 0, 0.7)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Card.Title style={{ fontSize: "35px" }}>{categoryName}</Card.Title>
      </Card.ImgOverlay>
    </Card>
  );
}

export default CategoryCard;
