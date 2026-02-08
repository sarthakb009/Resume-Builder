import { useState } from 'react'
import './ResumeEditor.css'

function ResumeEditor({ data, onChange }) {
  const [openSection, setOpenSection] = useState('header')

  const update = (path, value) => {
    const next = JSON.parse(JSON.stringify(data))
    const parts = path.split('.')
    let cur = next
    for (let i = 0; i < parts.length - 1; i++) {
      const key = parts[i]
      if (!(key in cur)) cur[key] = {}
      cur = cur[key]
    }
    cur[parts[parts.length - 1]] = value
    onChange(next)
  }

  const updateContact = (key, value) => {
    onChange({ ...data, contact: { ...data.contact, [key]: value } })
  }

  const updateSkill = (index, field, value) => {
    const skills = [...(data.skills || [])]
    if (!skills[index]) skills[index] = { label: '', text: '' }
    skills[index][field] = value
    onChange({ ...data, skills: skills })
  }

  const addSkill = () => {
    onChange({ ...data, skills: [...(data.skills || []), { label: '', text: '' }] })
  }

  const removeSkill = (index) => {
    const skills = data.skills?.filter((_, i) => i !== index) || []
    onChange({ ...data, skills })
  }

  const updateProject = (index, field, value) => {
    const projects = [...(data.projects || [])]
    if (!projects[index]) projects[index] = { name: '', badge: '', description: '', links: [{ label: '', url: '' }] }
    projects[index][field] = value
    onChange({ ...data, projects })
  }

  const updateProjectLink = (projIndex, linkIndex, field, value) => {
    const projects = JSON.parse(JSON.stringify(data.projects || []))
    if (!projects[projIndex]) projects[projIndex] = { name: '', badge: '', description: '', links: [{ label: '', url: '' }] }
    if (!projects[projIndex].links[linkIndex]) projects[projIndex].links[linkIndex] = { label: '', url: '' }
    projects[projIndex].links[linkIndex][field] = value
    onChange({ ...data, projects })
  }

  const addProjectLink = (projIndex) => {
    const projects = JSON.parse(JSON.stringify(data.projects || []))
    if (!projects[projIndex]) projects[projIndex] = { name: '', badge: '', description: '', links: [] }
    if (!Array.isArray(projects[projIndex].links)) projects[projIndex].links = []
    projects[projIndex].links.push({ label: '', url: '' })
    onChange({ ...data, projects })
  }

  const addProject = () => {
    onChange({
      ...data,
      projects: [...(data.projects || []), { name: '', badge: '', description: '', links: [{ label: '', url: '' }] }],
    })
  }

  const removeProject = (index) => {
    const projects = data.projects?.filter((_, i) => i !== index) || []
    onChange({ ...data, projects })
  }

  const updateExperience = (jobIndex, field, value) => {
    const experience = JSON.parse(JSON.stringify(data.experience || []))
    if (!experience[jobIndex]) experience[jobIndex] = { jobTitle: '', company: '', location: '', dates: '', bullets: [] }
    experience[jobIndex][field] = field === 'bullets' ? (typeof value === 'string' ? value.split('\n').filter(Boolean) : value) : value
    onChange({ ...data, experience })
  }

  const addExperience = () => {
    onChange({
      ...data,
      experience: [...(data.experience || []), { jobTitle: '', company: '', location: '', dates: '', bullets: [] }],
    })
  }

  const removeExperience = (index) => {
    const experience = data.experience?.filter((_, i) => i !== index) || []
    onChange({ ...data, experience })
  }

  const updateEducation = (field, value) => {
    onChange({ ...data, education: { ...(data.education || {}), [field]: value } })
  }

  const toggle = (section) => setOpenSection((s) => (s === section ? '' : section))

  return (
    <div className="resume-editor">
      <h2 className="editor-title">Edit resume</h2>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('header')}>
          Header & contact
        </button>
        {openSection === 'header' && (
          <div className="editor-section-body">
            <label>Name</label>
            <input value={data.name || ''} onChange={(e) => update('name', e.target.value)} />
            <label>Job title</label>
            <input value={data.title || ''} onChange={(e) => update('title', e.target.value)} />
            <label>Dev badge (e.g. &lt;/&gt;)</label>
            <input value={data.devBadge || ''} onChange={(e) => update('devBadge', e.target.value)} placeholder="</>" />
            <label>Stack line</label>
            <input value={data.stack || ''} onChange={(e) => update('stack', e.target.value)} />
            <label>Email</label>
            <input type="email" value={data.contact?.email || ''} onChange={(e) => updateContact('email', e.target.value)} />
            <label>Phone</label>
            <input value={data.contact?.phone || ''} onChange={(e) => updateContact('phone', e.target.value)} />
            <label>LinkedIn URL</label>
            <input value={data.contact?.linkedin || ''} onChange={(e) => updateContact('linkedin', e.target.value)} />
            <label>Portfolio URL</label>
            <input value={data.contact?.portfolio || ''} onChange={(e) => updateContact('portfolio', e.target.value)} />
          </div>
        )}
      </div>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('summary')}>
          Summary
        </button>
        {openSection === 'summary' && (
          <div className="editor-section-body">
            <label>Professional summary</label>
            <textarea rows={4} value={data.summary || ''} onChange={(e) => update('summary', e.target.value)} />
          </div>
        )}
      </div>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('skills')}>
          Skills
        </button>
        {openSection === 'skills' && (
          <div className="editor-section-body">
            {(data.skills || []).map((s, i) => (
              <div key={i} className="editor-row">
                <input placeholder="Label" value={s.label || ''} onChange={(e) => updateSkill(i, 'label', e.target.value)} className="skill-label" />
                <input placeholder="Skills list" value={s.text || ''} onChange={(e) => updateSkill(i, 'text', e.target.value)} className="skill-text" />
                <button type="button" className="btn-remove" onClick={() => removeSkill(i)}>Remove</button>
              </div>
            ))}
            <button type="button" className="btn-add" onClick={addSkill}>+ Add skill line</button>
          </div>
        )}
      </div>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('projects')}>
          Projects
        </button>
        {openSection === 'projects' && (
          <div className="editor-section-body">
            {(data.projects || []).map((proj, i) => (
              <div key={i} className="editor-block">
                <label>Project name</label>
                <input value={proj.name || ''} onChange={(e) => updateProject(i, 'name', e.target.value)} />
                <label>Badge (optional)</label>
                <input value={proj.badge || ''} onChange={(e) => updateProject(i, 'badge', e.target.value)} placeholder="e.g. 17+ NPM packages" />
                <label>Description</label>
                <textarea rows={2} value={proj.description || ''} onChange={(e) => updateProject(i, 'description', e.target.value)} />
                <label>Links</label>
                {(proj.links || []).map((link, j) => (
                  <div key={j} className="editor-row">
                    <input placeholder="Label" value={link.label || ''} onChange={(e) => updateProjectLink(i, j, 'label', e.target.value)} />
                    <input placeholder="URL" value={link.url || ''} onChange={(e) => updateProjectLink(i, j, 'url', e.target.value)} />
                  </div>
                ))}
                <button type="button" className="btn-add" onClick={() => addProjectLink(i)}>+ Add link</button>
                <button type="button" className="btn-remove" onClick={() => removeProject(i)}>Remove project</button>
              </div>
            ))}
            <button type="button" className="btn-add" onClick={addProject}>+ Add project</button>
          </div>
        )}
      </div>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('experience')}>
          Experience
        </button>
        {openSection === 'experience' && (
          <div className="editor-section-body">
            {(data.experience || []).map((job, i) => (
              <div key={i} className="editor-block">
                <label>Job title</label>
                <input value={job.jobTitle || ''} onChange={(e) => updateExperience(i, 'jobTitle', e.target.value)} />
                <label>Company</label>
                <input value={job.company || ''} onChange={(e) => updateExperience(i, 'company', e.target.value)} />
                <label>Location</label>
                <input value={job.location || ''} onChange={(e) => updateExperience(i, 'location', e.target.value)} />
                <label>Dates</label>
                <input value={job.dates || ''} onChange={(e) => updateExperience(i, 'dates', e.target.value)} placeholder="e.g. 02/2025 – Present" />
                <label>Bullets (one per line)</label>
                <textarea
                  rows={8}
                  value={(job.bullets || []).join('\n')}
                  onChange={(e) => updateExperience(i, 'bullets', e.target.value)}
                  placeholder="One achievement per line"
                />
                <button type="button" className="btn-remove" onClick={() => removeExperience(i)}>Remove job</button>
              </div>
            ))}
            <button type="button" className="btn-add" onClick={addExperience}>+ Add experience</button>
          </div>
        )}
      </div>

      <div className="editor-section">
        <button type="button" className="editor-section-head" onClick={() => toggle('education')}>
          Education
        </button>
        {openSection === 'education' && (
          <div className="editor-section-body">
            <label>Degree</label>
            <input value={data.education?.degree || ''} onChange={(e) => updateEducation('degree', e.target.value)} />
            <label>Institution</label>
            <input value={data.education?.institution || ''} onChange={(e) => updateEducation('institution', e.target.value)} />
            <label>Location</label>
            <input value={data.education?.location || ''} onChange={(e) => updateEducation('location', e.target.value)} />
          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeEditor
