import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px" }}>
      <Link to="/home">Home</Link>
      <Link to="/home?type=tv">TV Shows</Link>
      <Link to="/home?type=movie">Movies</Link>
      <Link to="/home?type=game">Video Games</Link>
      <Link to="/search">Search</Link>
    </nav>
  );
}