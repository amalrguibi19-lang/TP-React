const colors = {
  Roman: "purple", Littérature: "pink", Informatique: "blue",
  Histoire: "amber", Science: "green"
};

export default function GenreBadge({ genre }) {
  return <span className={`genre-badge ${colors[genre] || "gray"}`}>{genre}</span>;
}