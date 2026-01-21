import React from 'react'

const Projects = () => {
  return (
     <section id="projects" className="section">
    <h2>Projects</h2>

    <div className="projects">
      <div className="project-card">
        <h3>E-commerce App</h3>
        <p>Full-stack MERN app with authentication and payments.</p>
        <a href="https://amazona-udid.vercel.app/">Live</a> | <a href="https://github.com/Ruby-Jazz/Amazona">GitHub</a>
      </div>

      <div className="project-card">
        <h3>Educational Website</h3>
        <p>Responsive Educational website</p>
        <a href="http://educity-azure.vercel.app/">Live</a> | <a href="https://github.com/Ruby-Jazz/educity">GitHub</a>
      </div>
    </div>
  </section>
  )
}

export default Projects