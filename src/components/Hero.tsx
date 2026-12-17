import { site } from '../data/site';

export default function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-name">
      <div className="specimen">
        <h1 id="hero-name">
          {site.name}
          <span className="guide guide--cap" aria-hidden="true"><span>Cap height</span></span>
          <span className="guide guide--x" aria-hidden="true"><span>x-height</span></span>
          <span className="guide guide--base" aria-hidden="true"><span>Baseline</span></span>
        </h1>
      </div>

      <div className="grid12 hero__foot">
        <p className="lead">Software engineer at Goldman Sachs, building with Python, Java and the web.</p>
        <div className="actions">
          <a href="#projects" className="btn">
            View Projects
          </a>
          <a href="#resume" className="btn btn--quiet">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
