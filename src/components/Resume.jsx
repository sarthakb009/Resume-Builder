/**
 * ATS-Optimized Resume Template – renders from data prop.
 */
function Resume({ data }) {
  if (!data) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.name,
    jobTitle: data.title,
    description: data.summary,
    knowsAbout: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'Redux', 'Tailwind CSS', 'RESTful APIs', 'Git', 'Jest', 'React Native'],
    email: data.contact?.email,
    telephone: data.contact?.phone ? `+91${data.contact.phone.replace(/\D/g, '')}` : undefined,
    url: data.contact?.portfolio,
  };

  return (
    <article className="resume" itemScope itemType="https://schema.org/Person">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="resume-header">
        <div className="resume-header-top">
          <h1 className="resume-name" itemProp="name">{data.name}</h1>
          {data.devBadge && (
            <span
              className="resume-dev-badge"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: data.devBadge.replace(/</g, '&lt;').replace(/>/g, '&gt;') }}
            />
          )}
        </div>
        <p className="resume-title" itemProp="jobTitle">{data.title}</p>
        {data.stack && <p className="resume-stack">{data.stack}</p>}
        <address className="resume-contact">
          {data.contact?.email && (
            <>
              <a href={`mailto:${data.contact.email}`} itemProp="email">{data.contact.email}</a>
              <span className="contact-sep">·</span>
            </>
          )}
          {data.contact?.phone && (
            <>
              <a href={`tel:+91${data.contact.phone.replace(/\D/g, '')}`} itemProp="telephone">{data.contact.phone}</a>
              <span className="contact-sep">·</span>
            </>
          )}
          {data.contact?.linkedin && (
            <>
              <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <span className="contact-sep">·</span>
            </>
          )}
          {data.contact?.portfolio && (
            <a href={data.contact.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
          )}
        </address>
      </header>

      <main className="resume-main">
        <section className="resume-section" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="resume-section-title">Professional Summary</h2>
          <p className="resume-summary" itemProp="description">{data.summary}</p>
        </section>

        <section className="resume-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="resume-section-title">Technical Skills</h2>
          <div className="skills-grid">
            {data.skills?.map((s, i) => (
              <p key={i} className="skill-line"><strong>{s.label}</strong> {s.text}</p>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="resume-section-title">Projects</h2>
          {data.projects?.map((proj, i) => (
            <div key={i} className="project-highlight">
              <h3 className="project-name">
                {proj.name}
                {proj.badge && <span className="project-badge">{proj.badge}</span>}
              </h3>
              <p className="project-desc">{proj.description}</p>
              <p className="project-links">
                {proj.links?.map((link, j) => (
                  <span key={j}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    {j < proj.links.length - 1 && <span className="contact-sep">·</span>}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </section>

        <section className="resume-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="resume-section-title">Professional Experience</h2>
          {data.experience?.map((job, i) => (
            <div key={i} className="experience-job">
              <div className="job-header">
                <h3 className="job-title">{job.jobTitle}</h3>
                <span className="job-company">{job.company}</span>
                <span className="job-meta">{job.location} · {job.dates}</span>
              </div>
              <ul className="job-achievements">
                {job.bullets?.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section" aria-labelledby="education-heading">
          <h2 id="education-heading" className="resume-section-title">Education</h2>
          {data.education && (
            <div className="education-entry">
              <h3 className="education-degree">{data.education.degree}</h3>
              <p className="education-institution">{data.education.institution}</p>
              <p className="education-location">{data.education.location}</p>
            </div>
          )}
        </section>
      </main>
    </article>
  );
}

export default Resume;
