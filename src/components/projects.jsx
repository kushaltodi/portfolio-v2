import { projects } from "../projects.js";

export default function Projects() {
  return (
    <section id="projects" className="projects sec-pad">
      <div className="main-container">
        <h2 className="heading-sec__mb-med">
          <span className="heading-sec__main">Selected projects</span>
        </h2>
        {projects.map(project => (
          <article key={project.id} id={project.id} className="projects__row">
            <div>
              <p className="project-area">{project.area}</p>
              <h3 className="projects__row-content-title">{project.title}</h3>
              <p className="projects__row-content-desc">{project.summary}</p>
            </div>
            <dl>
              <dt>Problem</dt>
              <dd>{project.problem}</dd>
              <dt>My contribution</dt>
              <dd>{project.contribution}</dd>
              <dt>Architecture</dt>
              <dd>{project.architecture}</dd>
              <dt>Results</dt>
              <dd>
                {project.results?.map(({ value, label }) => (
                  <p key={label}><strong>{value}</strong> {label}</p>
                ))}
                {project.resultNote}
              </dd>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
