import "../../App.css";

export function Loader() {
  return (
    <div
      className="container loader-section"
      role="status"
      aria-label="Loading Content"
    >
      <div className="loader"></div>
    </div>
  );
}
