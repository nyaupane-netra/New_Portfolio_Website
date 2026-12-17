import Reveal from './Reveal';

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <Reveal className="resume__panel">
          <div>
            <p className="kicker">05 / resume</p>
            <h2>Curriculum Vitae.</h2>
            <p className="lead">
              Download my full resume for a detailed look at my experience, education, and certifications.
            </p>
          </div>

          <div className="resume__offer">
            <h3>Ready to work together?</h3>
            <p>
              My resume provides a comprehensive overview of my technical skills and the impact I’ve delivered throughout my career.
            </p>
            <div className="actions">
              <a href="/Netra-Nyaupane-Resume.pdf" target="_blank" rel="noreferrer" className="btn">
                View / Download PDF
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
