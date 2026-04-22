import { HeroSection } from "../components/HeroSection";
import { SectionCard } from "../components/SectionCard";

export function Home() {
  return (
    <>
      <HeroSection />

      <div className="grid-two">
        <SectionCard
          title="What You Can Find Here"
          description="A few quick details about the site and what each page is for."
        >
          <ul className="list-clean">
            <li>A home page with a short introduction</li>
            <li>An about page with my background and interests</li>
            <li>A contact page with a working message form</li>
          </ul>
        </SectionCard>

        <SectionCard
          title="What This Project Shows"
          description="The website was built step by step, with each part adding something useful."
        >
          <div className="stats-row">
            <div className="stat">
              <strong>3</strong>
              <span>Main pages connected by routing</span>
            </div>
            <div className="stat">
              <strong>3</strong>
              <span>Theme choices across the site</span>
            </div>
            <div className="stat">
              <strong>1</strong>
              <span>Contact form with modal result</span>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Page Overview"
        description="Each page has its own purpose and is made from smaller reusable sections."
      >
        <div className="grid-three">
          <div className="contact-card">
            <strong>Home</strong>
            <p>A welcome section and a short overview of the website.</p>
          </div>
          <div className="contact-card">
            <strong>About</strong>
            <p>A short biography, values, and a simple learning journey.</p>
          </div>
          <div className="contact-card">
            <strong>Contact</strong>
            <p>Contact details, a form, and a modal that shows the message.</p>
          </div>
        </div>
      </SectionCard>
    </>
  );
}
