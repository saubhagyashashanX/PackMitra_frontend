import { Link } from "react-router-dom";
import "./styles/main.css";

function NotFound() {
  return (
    <div className="page-container">
      <div className="rocket-card" style={{ textAlign: "center", maxWidth: "500px" }}>
        <h2 className="section-title">Page Not Found</h2>
        <p style={{ color: "#666", marginBottom: "24px" }}>
          Looks like you've followed a broken link or entered a URL that doesn't exist on this site.
        </p>
        <Link to="/" className="btn-primary" style={{ textDecoration: "none", display: "inline-block" }}>
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
