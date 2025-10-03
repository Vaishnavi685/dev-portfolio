// src/components/projects/ProjectList.jsx
import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { Link } from "react-router-dom";
import "../../styles/projectlist.css";

const ProjectList = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="project-list">
      <h2>My Projects</h2>
      {projects.length === 0 && <p>No projects uploaded yet.</p>}
      {projects.map((project) => (
        <div key={project.id} className="project-card">
          {project.imageUrl && <img src={project.imageUrl} alt={project.title} />}
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p><strong>Tech:</strong> {project.techStack}</p>
          <div className="project-links">
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noreferrer">GitHub</a>
            )}
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" rel="noreferrer">Demo</a>
            )}
            <Link to={`/upload/${project.id}`} className="edit-btn">Edit</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
