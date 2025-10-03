// src/components/projects/ProjectForm.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { db, storage, auth } from "../../firebase";
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "../../styles/projectform.css";





const ProjectForm = () => {
  const { projectId } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [demoLink, setDemoLink] = useState("");
  const [image, setImage] = useState(null);

  // Fetch project data if editing
  useEffect(() => {
    if (projectId) {
      const fetchProject = async () => {
        const docRef = doc(db, "projects", projectId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().userId === auth.currentUser.uid) {
          const data = docSnap.data();
          setTitle(data.title);
          setDescription(data.description);
          setTechStack(data.techStack);
          setGithubLink(data.githubLink);
          setDemoLink(data.demoLink);
        }
      };
      fetchProject();
    }
  }, [projectId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = "";
      if (image) {
        const storageRef = ref(storage, `projects/${Date.now()}-${image.name}`);
        await uploadBytes(storageRef, image);
        imageUrl = await getDownloadURL(storageRef);
      }

      if (projectId) {
        // Update existing project
        const projectRef = doc(db, "projects", projectId);
        await updateDoc(projectRef, {
          title,
          description,
          techStack,
          githubLink,
          demoLink,
          ...(imageUrl && { imageUrl }),
        });
        alert("✅ Project updated!");
      } else {
        // Add new project
        await addDoc(collection(db, "projects"), {
          userId: auth.currentUser.uid,
          title,
          description,
          techStack,
          githubLink,
          demoLink,
          imageUrl,
          createdAt: serverTimestamp(),
        });
        alert("✅ Project uploaded!");
        setTitle("");
        setDescription("");
        setTechStack("");
        setGithubLink("");
        setDemoLink("");
        setImage(null);
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error saving project");
    }
  };

  return (
    <div className="project-form-container">
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>{projectId ? "Edit Project" : "Upload Project"}</h2><br/>
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Tech Stack (React, Java, etc.)"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
        required
      />
      <input
        type="url"
        placeholder="GitHub Link"
        value={githubLink}
        onChange={(e) => setGithubLink(e.target.value)}
      />
      <input
        type="url"
        placeholder="Demo Link"
        value={demoLink}
        onChange={(e) => setDemoLink(e.target.value)}
      />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button type="submit">{projectId ? "Update Project" : "Submit Project"}</button>
    </form>
    </div>
  );
};

export default ProjectForm;
