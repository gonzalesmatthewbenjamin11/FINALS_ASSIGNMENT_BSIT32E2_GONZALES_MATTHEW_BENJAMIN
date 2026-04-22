import { useState } from "react";
import { useForm } from "react-hook-form";
import { PageHeading } from "../components/PageHeading";
import { SubmissionModal } from "../components/SubmissionModal";

type ContactFormValues = {
  sender: string;
  message: string;
};

export function Contact() {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = (data: ContactFormValues) => {
    setSubmittedData(data);
    reset();
  };

  return (
    <>
      <PageHeading
        eyebrow="Contact Me"
        title="Feel free to leave a short message."
        description="This page is for simple contact details and a working message form."
      />

      <div className="contact-layout">
        <section className="contact-panel">
          <h2>Contact Details</h2>
          <p>
            If you want to reach out, you can use the form on this page. I kept
            it simple so it is easy to use and easy to read.
          </p>

          <div className="contact-card">
            <strong>Email</strong>
            <p>matthewgonzales@example.com</p>
          </div>

          <div className="contact-card">
            <strong>Location</strong>
            <p>Philippines</p>
          </div>

          <div className="contact-card">
            <strong>Note</strong>
            <p>The form checks that both fields are filled in before submission.</p>
          </div>
        </section>

        <section className="contact-panel">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-field">
              <label htmlFor="sender">Sender Name</label>
              <input
                id="sender"
                type="text"
                placeholder="Your name"
                {...register("sender", {
                  required: "Sender name is required.",
                })}
              />
              {errors.sender ? (
                <span className="error-text">{errors.sender.message}</span>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={6}
                placeholder="Write your message"
                {...register("message", {
                  required: "Message is required.",
                })}
              />
              {errors.message ? (
                <span className="error-text">{errors.message.message}</span>
              ) : null}
            </div>

            <button type="submit" className="button button-primary">
              Send Message
            </button>
          </form>
        </section>
      </div>

      {submittedData ? (
        <SubmissionModal
          sender={submittedData.sender}
          message={submittedData.message}
          onClose={() => setSubmittedData(null)}
        />
      ) : null}
    </>
  );
}
