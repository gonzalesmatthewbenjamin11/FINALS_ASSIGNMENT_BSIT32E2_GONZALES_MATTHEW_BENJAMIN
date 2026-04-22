import { PageHeading } from "../components/PageHeading";
import { SectionCard } from "../components/SectionCard";

export function Contact() {
  return (
    <>
      <PageHeading
        eyebrow="Contact Me"
        title="Here are a few basic ways to reach me."
        description="The theme controls above also affect this page so the whole website keeps a consistent look."
      />

      <div className="grid-two">
        <SectionCard
          title="Contact Details"
          description="Basic information shown as part of the required contact page."
        >
          <div className="contact-card">
            <strong>Email</strong>
            <p>matthewgonzales@example.com</p>
          </div>
          <div className="contact-card">
            <strong>Location</strong>
            <p>Philippines</p>
          </div>
          <div className="contact-card">
            <strong>Availability</strong>
            <p>Open to project discussions and collaboration.</p>
          </div>
        </SectionCard>

        <SectionCard
          title="Current Focus"
          description="At this stage of the project, the contact page is used to present basic information in a clean layout."
        >
          <ul className="list-clean">
            <li>Clear contact details</li>
            <li>Responsive layout</li>
            <li>Modular content sections</li>
          </ul>
        </SectionCard>
      </div>
    </>
  );
}
