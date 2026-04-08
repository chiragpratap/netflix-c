const MovieCard = ({ item }) => {
  return (
    <div style={{ margin: "10px" }}>
      <img
        src={
          item.primaryImage?.url ||
          "https://via.placeholder.com/150"
        }
        width="150"
      />
      <p>{item.primaryTitle}</p>
    </div>
  );
};

export default MovieCard;