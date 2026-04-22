type SubmissionModalProps = {
  sender: string;
  message: string;
  onClose: () => void;
};

export function SubmissionModal({
  sender,
  message,
  onClose,
}: SubmissionModalProps) {
  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="submission-title"
      >
        <span className="eyebrow">Submitted</span>
        <h2 id="submission-title">Your message has been sent.</h2>
        <p>
          Here is the information you entered in the form.
        </p>

        <div className="contact-card">
          <strong>Sender</strong>
          <p>{sender}</p>
        </div>

        <div className="contact-card">
          <strong>Message</strong>
          <div className="message-box">{message}</div>
        </div>

        <div className="hero-actions">
          <button type="button" className="button button-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
