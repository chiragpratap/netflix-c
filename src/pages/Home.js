import { useEffect, useState } from "react";
import { fetchTitles } from "../services/api";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchTitles();

      console.log("FULL RESPONSE:", res.data);

      setData(res.data.titles || []);
    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  return (
    <div style={{ background: "#111", color: "white" }}>
      <h1> Movies & Shows</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.length > 0 ? (
          data.map((item) => (
            <div key={item.id} style={{ margin: "10px" }}>
              <img
                src={
                  item.primaryImage?.url ||
                  "https://via.placeholder.com/150"
                }
                alt={item.primaryTitle}
                width="150"
              />
              <p>{item.primaryTitle}</p>
              <p> {item.rating?.aggregateRating}</p>
            </div>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}