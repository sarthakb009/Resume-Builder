import { useRef, useState } from 'react'
import html2pdf from 'html2pdf.js'
import Resume from './components/Resume'
import ResumeEditor from './components/ResumeEditor'
import { defaultResume } from './data/defaultResume'
import './components/resume.css'
import './App.css'

function App() {
  const resumeRef = useRef(null)
  const [resumeData, setResumeData] = useState(() => JSON.parse(JSON.stringify(defaultResume)))
  const [showEditor, setShowEditor] = useState(true)

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return
    const name = (resumeData.name || 'Resume').replace(/\s+/g, '-')

    const opt = {
      margin: [8, 8, 8, 8],
      filename: `${name}-Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css', 'legacy'] }
    }

    const clone = resumeRef.current.cloneNode(true)
    const resumeEl = clone.querySelector('.resume') || clone.firstElementChild
    if (resumeEl) {
      resumeEl.style.width = '194mm'
      resumeEl.style.maxWidth = '194mm'
      resumeEl.style.boxSizing = 'border-box'
      resumeEl.style.fontSize = '7.5pt'
      resumeEl.style.padding = '8px 12px'
    }
    clone.style.width = '194mm'
    clone.style.overflow = 'hidden'

    // Prevent breaking inside each block; keep compact for 2 pages
    clone.querySelectorAll('.resume-main').forEach(el => { el.style.gap = '0.4rem' })
    clone.querySelectorAll('.resume-section-title').forEach(el => {
      el.style.fontSize = '0.62rem'
      el.style.marginBottom = '0.22rem'
      el.style.paddingBottom = '0.15rem'
    })
    clone.querySelectorAll('.job-achievements li').forEach(el => {
      el.style.marginBottom = '0.26rem'
      el.style.fontSize = '0.68rem'
      el.style.lineHeight = '1.48'
    })
    clone.querySelectorAll('.skill-line').forEach(el => {
      el.style.fontSize = '0.65rem'
      el.style.lineHeight = '1.36'
    })
    clone.querySelectorAll('.experience-job').forEach((el, i) => {
      el.style.padding = '0.45rem 0.55rem'
      el.style.marginTop = i > 0 ? '0.45rem' : '0'
      el.style.pageBreakInside = 'avoid'
      el.style.breakInside = 'avoid'
      if (i === 1) {
        el.style.pageBreakBefore = 'always'
        el.style.breakBefore = 'page'
      }
    })
    clone.querySelectorAll('.resume-summary').forEach(el => {
      el.style.fontSize = '0.7rem'
      el.style.lineHeight = '1.4'
    })
    clone.querySelectorAll('.project-highlight').forEach(el => {
      el.style.padding = '0.35rem 0.5rem'
      el.style.pageBreakInside = 'avoid'
      el.style.breakInside = 'avoid'
    })
    clone.querySelectorAll('.project-name').forEach(el => { el.style.fontSize = '0.75rem' })
    clone.querySelectorAll('.project-desc').forEach(el => {
      el.style.fontSize = '0.64rem'
      el.style.lineHeight = '1.36'
      el.style.marginTop = '0.15rem'
    })
    clone.querySelectorAll('.project-links').forEach(el => { el.style.fontSize = '0.6rem'; el.style.marginTop = '0.15rem' })
    clone.querySelectorAll('.education-entry').forEach(el => {
      el.style.padding = '0.35rem 0.5rem'
      el.style.pageBreakInside = 'avoid'
      el.style.breakInside = 'avoid'
    })
    clone.querySelectorAll('.resume-header').forEach(el => {
      el.style.paddingBottom = '0.4rem'
      el.style.marginBottom = '0.45rem'
    })
    clone.querySelectorAll('.resume-name').forEach(el => { el.style.fontSize = '1.2rem' })
    clone.querySelectorAll('.resume-dev-badge').forEach(el => { el.style.fontSize = '0.75rem'; el.style.padding = '0.1rem 0.28rem' })
    clone.querySelectorAll('.resume-title').forEach(el => { el.style.fontSize = '0.78rem' })
    clone.querySelectorAll('.resume-stack').forEach(el => { el.style.fontSize = '0.55rem'; el.style.marginTop = '0.08rem' })
    clone.querySelectorAll('.resume-contact').forEach(el => { el.style.marginTop = '0.35rem'; el.style.fontSize = '0.6rem' })
    clone.querySelectorAll('.job-header').forEach(el => { el.style.marginBottom = '0.32rem' })
    clone.querySelectorAll('.experience-job .job-title').forEach(el => { el.style.fontSize = '0.78rem' })
    clone.querySelectorAll('.job-company, .job-meta').forEach(el => { el.style.fontSize = '0.67rem' })
    clone.querySelectorAll('.education-degree').forEach(el => { el.style.fontSize = '0.78rem' })
    clone.querySelectorAll('.education-institution').forEach(el => { el.style.fontSize = '0.68rem' })
    clone.querySelectorAll('.education-location').forEach(el => { el.style.fontSize = '0.65rem' })

    await html2pdf().set(opt).from(clone).save()
  }

  return (
    <div className="resume-wrapper">
      <div className="app-toolbar">
        <button type="button" className="toolbar-btn" onClick={() => setShowEditor((s) => !s)}>
          {showEditor ? 'Hide editor' : 'Edit resume'}
        </button>
        <button type="button" className="download-pdf-btn" onClick={handleDownloadPDF}>
          Download PDF
        </button>
      </div>
      <div className="app-layout">
        {showEditor && (
          <aside className="app-editor-column">
            <ResumeEditor data={resumeData} onChange={setResumeData} />
          </aside>
        )}
        <div className="app-preview-column" ref={resumeRef}>
          <Resume data={resumeData} />
        </div>
      </div>
    </div>
  )
}

export default App
