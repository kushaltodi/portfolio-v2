import { technicalStack } from "../projects.js";

export default function About() {
  return (
    <section id="about" className="about sec-pad">
      <div className="main-container">
        <h2 className="heading-sec__mb-med">
          <span className="heading-sec__main">About me</span>
        </h2>
        <div className="about__content">
          <div>
            <h3 className="about__content-title">What I build</h3>
            <div className="about__content-details">
              <p className="about__content-details-para">
                I work across the stack, from React interfaces to backend services and cloud infrastructure.
                My AI projects connect agents to existing applications so teams can handle requests,
                extract data from documents, and act on incoming emails.
              </p>
              <p className="about__content-details-para">
                I’ve designed 100+ REST APIs and built a multi-tenant identity platform
                with OAuth2 and role-based access. I also cut release time from 25 minutes to
                under five with Docker, Kubernetes, Helm, and CI/CD.
              </p>
              <p className="about__content-details-para">
                I share practical lessons about backend development and infrastructure on LinkedIn and Instagram.
              </p>
            </div>
            <a href="#contact" className="btn btn--med btn--theme">Contact</a>
          </div>
          <div>
            <h3 className="about__content-title">My skills</h3>
            {technicalStack.map(({ area, tools }) => (
              <div key={area}>
                <h4 className="skill-area">{area}</h4>
                <ul className="skills">
                  {tools.map(tool => <li className="skills__skill" key={tool}>{tool}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
