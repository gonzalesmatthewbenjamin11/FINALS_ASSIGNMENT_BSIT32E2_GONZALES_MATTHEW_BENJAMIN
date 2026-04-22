import { Link } from "react-router-dom";
import { PageHeading } from "../components/PageHeading";
import { SectionCard } from "../components/SectionCard";

export function NotFound() {
  return (
    <>
      <PageHeading
        eyebrow="404 Error"
        title="The page you are looking for cannot be found."
        description="The link may be incorrect, or the page may have been moved."
      />

      <SectionCard
        title="Go Back"
        description="You can return to one of the main pages using the buttons below."
      >
        <div className="hero-actions empty-state">
          <Link className="button button-primary" to="/">
            Go to Home
          </Link>
          <Link className="button button-secondary" to="/contact">
            Go to Contact
          </Link>
        </div>
      </SectionCard>
    </>
  );
}
