import { useEffect, useState } from "react";
import { fetchTitles } from "../services/api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await fetchTitles();
    setData(res.data.titles || []);
  };

  const filtered = data.filter((item) =>
    item.primaryTitle
      ?.toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div style={{ background: "#111", color: "white" }}>
      <input
        placeholder="Search..."
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.map((item) => (
        <p key={item.id}>{item.primaryTitle}</p>
      ))}
    </div>
  );
}