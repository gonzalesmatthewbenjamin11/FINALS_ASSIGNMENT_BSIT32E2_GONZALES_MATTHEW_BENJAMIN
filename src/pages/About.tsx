import { PageHeading } from "../components/PageHeading";
import { SectionCard } from "../components/SectionCard";

export function About() {
  return (
    <>
      <PageHeading
        eyebrow="About Me"
        title="I enjoy learning by building projects that solve simple problems well."
        description="This page gives a short introduction to who I am and how I approach my work."
      />

      <div className="grid-two">
        <SectionCard
          title="Short Introduction"
          description="I am a BSIT student who likes turning class requirements into working, easy-to-understand projects."
        >
          <p>
            I prefer projects that are neat, readable, and practical. For this
            website, I focused on making each page clear, functional, and easy
            to navigate without adding unnecessary complexity.
          </p>
        </SectionCard>

        <SectionCard
          title="What Matters to Me"
          description="These are the habits I try to keep when working on school projects."
        >
          <div className="grid-three">
            <div className="contact-card">
              <strong>Clarity</strong>
              <p>I want the layout and code to be easy to follow.</p>
            </div>
            <div className="contact-card">
              <strong>Consistency</strong>
              <p>I like using reusable sections so the site feels organized.</p>
            </div>
            <div className="contact-card">
              <strong>Functionality</strong>
              <p>I focus on features that actually work and meet the requirement.</p>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Learning Journey"
        description="This project grew one step at a time as new topics were introduced."
      >
        <div className="timeline">
          <div className="timeline-item">
            <strong>Step 1: Building the pages</strong>
            <p>I started by creating the main pages and making navigation work properly.</p>
          </div>
          <div className="timeline-item">
            <strong>Step 2: Adding themes</strong>
            <p>I then added a shared theme system so the whole site could change style together.</p>
          </div>
          <div className="timeline-item">
            <strong>Step 3: Improving interaction</strong>
            <p>The last step was building the contact form and showing the submitted message in a modal.</p>
          </div>
        </div>
      </SectionCard>
    </>
  );
}
