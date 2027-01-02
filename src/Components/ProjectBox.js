import React from "react";
import { FaGithub } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";

const ProjectBox = ({ projectPhoto, projectName }) => {
  const desc = {
    Threadport: {
      desc: "A desktop companion for Claude Code. Resume a local chat across authorized profiles, find running sessions and automate test runs. Available for Windows, macOS and Linux.",
      github: "https://github.com/ANSH-JAIN-0210/threadport",
      website: "https://ansh-jain-0210.github.io/threadport/",
      label: "Website",
    },
    MemFlux: {
      desc: "Independent AI systems research on local LLM session checkpointing. Validated real KV restoration with llama.cpp and benchmarked native caching, replay and adaptive policies under compiler load.",
      github: "https://github.com/ANSH-JAIN-0210/memflux",
      website: "/memflux.html",
    },
    DiskBackup: {
      desc: "Back up Linux filesystems, LVM volumes and PostgreSQL databases. Reuse identical blocks across snapshots and verify each block during restore.",
      github: "https://github.com/ANSH-JAIN-0210/diskbackup",
      website: "https://github.com/ANSH-JAIN-0210/diskbackup#readme",
    },
    "Youtube 2.0": {
      desc: "A fully responsive YouTube clone built with React, featuring a modern UI, video playback, and seamless user interaction.",
      github: "https://github.com/ANSH-JAIN-0210/youtube-2.0",
      website:
        "https://youtube-2-0-fk5bbh2y6-ansh-jain-0210s-projects.vercel.app/",
    },
    "Gemini": {
      desc: "A Gemini clone is a sleek replica that mirrors the dual-natured brilliance of the original.",
      github: "https://github.com/ANSH-JAIN-0210/Gemini-Clone",
      website:
        "https://gemini-clone-eta-nine.vercel.app/",
    },
    "Clothing E-Commerce Site": {
      desc: "A modern e-commerce platform for clothing. Browse, filter, and purchase your favorite styles with ease.",
      github: "https://github.com/ANSH-JAIN-0210/E-commerce",
      website: "https://e-commerce-one-flame-18.vercel.app/",
    },
    "Job Tracking App": {
      desc: "A job tracking app that helps you stay organized, track applications, and land your dream role with ease.",
      github: "https://github.com/ANSH-JAIN-0210/Job-Application-Tracker-main",
      website: "https://job-application-tracker-omega.vercel.app/",
    },
    "Invoice": {
      desc: "An invoice generator that turns your transactions into sleek, professional bills in just a few clicks.",
      github: "https://github.com/ANSH-JAIN-0210/invoice-generator",
      website: "https://invoice-generator-six-gamma.vercel.app/",
    },
    "Typing Test App": {
      desc: "Test your typing speed and accuracy with this interactive typing test app, featuring real-time feedback and scoring.",
      github: "https://github.com/ANSH-JAIN-0210/typing-test",
      website: "https://typing-test-livid-sigma.vercel.app/",
    },
  };

  const project = desc[projectName];
  const showGithub = project.github !== "" ? "block" : "none";

  return (
    <div className="projectBox">
      {projectPhoto && <img className="projectPhoto" src={projectPhoto} alt={projectName + " preview"} />}
      <div>
        <h3>{projectName}</h3>
        <p>{project.desc}</p>
        <a
          style={{ display: showGithub }}
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="projectbtn">
            <FaGithub /> Github
          </button>
        </a>
        <a href={project.website} target="_blank" rel="noopener noreferrer">
          <button className="projectbtn">
            <CgFileDocument /> {project.label || (projectName === "MemFlux" ? "Case study" : projectName === "DiskBackup" ? "Guide" : "Demo")}
          </button>
        </a>
      </div>
    </div>
  );
};

export default ProjectBox;
