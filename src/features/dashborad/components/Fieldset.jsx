import { useState } from 'react'
import Title from './fieldsets/Title'
import Summray from './fieldsets/Summray'
import Info from './fieldsets/Info'
import Hoppy from './fieldsets/Hoppy'
import Skills from './fieldsets/Skills'
import Languages from './fieldsets/Languages'
import Experiense from './fieldsets/Experiense'
import Projects from './fieldsets/Projects'
import Education from './fieldsets/Education'
import Certificates from './fieldsets/Certificates'
import Achivements from './fieldsets/Achivements'
import Customization from './fieldsets/Customization'

import Modern from '../../templates/Modern'

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Fieldset() {

const generatePDF = async () => {
  const input = document.getElementById("cv-template");
  if (!input) return;

  const fileName =
    cvData?.title?.title
      ? cvData.title.title.replace(/\s+/g, "_")
      : "Untitled_Resume";
  const canvas = await html2canvas(input, {
    scale: 1.3,
    useCORS: true,
    logging: false,
  });
  const imgData = canvas.toDataURL("image/jpeg", 0.55);
  const contentWidth = canvas.width;
  const contentHeight = canvas.height;
  const pxToMm = (px) => px * 0.264583;
  const pdfWidth = pxToMm(contentWidth);
  const pdfHeight = pxToMm(contentHeight);
  const pdf = new jsPDF("p", "mm", [pdfWidth, pdfHeight]);
  pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${fileName}.pdf`);
};


  const [cvData, setCvData] = useState({
    title: {},
    info: {},
    summary: {},
    hoppy: {},
    skills: {},
    languages: {},
    experience: {},
    projects: {},
    education: {},
    certificates: {},
    achievements: {},
    customization: {}
  });

  const updateSection = (section, data) => {
    setCvData(prev => ({
      ...prev, [section]: { ...prev[section], ...data }
    }))
  }

  const titlename =     cvData?.title?.title
      ? cvData.title.title.replace(/\s+/g, "_")
      : "Untitled Resume";

  return (
    <>
      <div className='statue'>
        <h3>{titlename}</h3>
      </div>
      <main className='fieldset-container'>

        {/* All Inputs */}
        <Title onChange={(data) => updateSection("title", data)} />
        <Info onChange={(data) => updateSection("info", data)} />
        <Summray onChange={(data) => updateSection("summary", data)} />
        <Hoppy onChange={(data) => updateSection("hoppy", data)} />
        <Skills onChange={(data) => updateSection("skills", data)} />
        <Languages onChange={(data) => updateSection("languages", data)} />
        <Experiense onChange={(data) => updateSection("experience", data)} />
        <Projects onChange={(data) => updateSection("projects", data)} />
        <Education onChange={(data) => updateSection("education", data)} />
        <Certificates onChange={(data) => updateSection("certificates", data)} />
        <Achivements onChange={(data) => updateSection("achievements", data)} />
        <Customization onChange={(data) => updateSection("customization", data)} />
        <div className='button-container'>
          <button onClick={generatePDF}>Generate PDF</button>
        </div>

        {/* Rendering ONLY selected template */}
        <div className='cv'>
          <div className='cv-container' id="cv-template">
            <Modern data={cvData} />
          </div>
        </div>

      </main >
    </>
  )
}

export default Fieldset
