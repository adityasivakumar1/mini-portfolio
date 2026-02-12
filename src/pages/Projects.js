import React, { useState } from "react";

function Projects() {

  const [project, setProject] = useState("");
  const [projectList, setProjectList] = useState([]);

  const addProject = () => {
    if (project !== "") {
      setProjectList([...projectList, project]);
      setProject("");
    }
  };

  return (
    <div>
      <h2>Projects Page</h2>

      <input
        type="text"
        placeholder="Enter Project"
        value={project}
        onChange={(e) => setProject(e.target.value)}
      />

      <button onClick={addProject}>Add</button>

      <ul>
        {projectList.map((p, index) => (
          <li key={index}>{p}</li>
        ))}
      </ul>

    </div>
  );
}

export default Projects;