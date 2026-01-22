import React, { useState } from 'react'

const Certificates = () => {
  const [viewPdf,setViewPdf] = useState(null);
  const pdfs = [
    {id:'full-stack', title: 'Full Stack Developer', src : '/Certificate/Full-Stack.pdf' },
    {id:'frontend', title: 'Frontend Developer', src : '/Certificate/Front-End.pdf' },
    {id:'backend', title: 'Backend  Developer', src : '/Certificate/Backend.pdf' },
    {id:'react', title: 'React', src : '/Certificate/React.pdf' },
    {id:'html', title: 'HTML', src : '/Certificate/Html.pdf' },
    {id:'css', title: 'CSS', src : '/Certificate/CSS.pdf' },
    {id:'sql', title: 'SQL', src : '/Certificate/SQL.pdf' },
    {id:'javascript', title: 'JavaScript', src : '/Certificate/JavaScript.pdf' },
    {id:'typescript', title: 'TypeScript', src : '/Certificate/TypeScript.pdf' }


  ]
  return (
    
  
  <section id="certificates" className="section">
    <h2>Certificates</h2>

    <div className="projects " >
      {pdfs && pdfs.map((pdf)=>  <div className="project-card" key={pdf.id}>
        <h2>{pdf.title}</h2>
<button className='btn' onClick={()=>setViewPdf(pdf.id)}>Show Pdf</button>
      </div>
      )}
    
     
      

    
    </div>
     { viewPdf &&<div className='pdf-overlay' onClick={()=>setViewPdf(null)} ><div className='pdf-container'onClick={(e)=>e.stopPropagation()}> <iframe
  src={pdfs.find((p)=>p.id === viewPdf).src}
 className='pdf-frame' title={pdfs.find((p)=>p.id === viewPdf).title}
></iframe><button className='btn close-btn' onClick={()=>setViewPdf(null)}>Close</button > </div></div>
}
  </section>

  )
}

export default Certificates