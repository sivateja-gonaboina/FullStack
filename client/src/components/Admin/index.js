import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

/* 🔥 LOCAL API */
const API = "https://admin-dashboard-api-ma4f.onrender.com";

function Admin() {
  /* ---------------- PROJECT STATE ---------------- */

  const [project, setProject] = useState({
    image: "",
    name: "",
    description: "",
  });

  const [projects, setProjects] = useState([]);

  /* ---------------- CLIENT STATE ---------------- */

  const [client, setClient] = useState({
    image: "",
    name: "",
    description: "",
    designation: "",
  });

  /* ---------------- CONTACT + SUBSCRIBERS ---------------- */

  const [contacts, setContacts] = useState([]);
  const [subs, setSubs] = useState([]);

  /* ---------------- FETCH ALL DATA ---------------- */

  useEffect(() => {
    fetchProjects();
    fetchContacts();
    fetchSubs();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get(`${API}/projects`);
    setProjects(res.data);
  };

  const fetchContacts = async () => {
    const res = await axios.get(`${API}/contacts`);
    setContacts(res.data);
  };

  const fetchSubs = async () => {
    const res = await axios.get(`${API}/subscribers`);
    setSubs(res.data);
  };

  /* ---------------- PROJECT ACTIONS ---------------- */

  const handleProjectChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const addProject = async () => {
    await axios.post(`${API}/projects`, project);

    alert("Project Added ✅");

    setProject({
      image: "",
      name: "",
      description: "",
    });

    fetchProjects();
  };

  const deleteProject = async (id) => {
    await axios.delete(`${API}/projects/${id}`);
    fetchProjects();
  };

  /* ---------------- CLIENT ACTIONS ---------------- */

  const handleClientChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const addClient = async () => {
    await axios.post(`${API}/clients`, client);

    alert("Client Added ✅");

    setClient({
      image: "",
      name: "",
      description: "",
      designation: "",
    });
  };

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      {/* ================= PROJECT FORM ================= */}

      <div className="adminSection">
        <h2>Add Project</h2>

        <input
          name="image"
          placeholder="Image URL"
          value={project.image}
          onChange={handleProjectChange}
        />

        <input
          name="name"
          placeholder="Project Name"
          value={project.name}
          onChange={handleProjectChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={project.description}
          onChange={handleProjectChange}
        />

        <button onClick={addProject}>Add Project</button>
      </div>

      {/* ================= PROJECT LIST ================= */}

      <div className="adminSection">
        <h2>Projects</h2>

        {projects.map((p) => (
          <div key={p._id} className="card">
            <img src={p.image} alt="project" />

            <div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <button
                className="deleteBtn"
                onClick={() => deleteProject(p._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= CLIENT FORM ================= */}

      <div className="adminSection">
        <h2>Add Client</h2>

        <input
          name="image"
          placeholder="Client Image URL"
          value={client.image}
          onChange={handleClientChange}
        />

        <input
          name="name"
          placeholder="Client Name"
          value={client.name}
          onChange={handleClientChange}
        />

        <input
          name="designation"
          placeholder="Designation"
          value={client.designation}
          onChange={handleClientChange}
        />

        <textarea
          name="description"
          placeholder="Testimonial"
          value={client.description}
          onChange={handleClientChange}
        />

        <button onClick={addClient}>Add Client</button>
      </div>

      {/* ================= CONTACT RESPONSES ================= */}

      <div className="adminSection">
        <h2>Contact Responses</h2>

        {contacts.map((c) => (
          <div key={c._id} className="infoCard">
            <p>
              <strong>Name:</strong> {c.fullName}
            </p>
            <p>
              <strong>Email:</strong> {c.email}
            </p>
            <p>
              <strong>Mobile:</strong> {c.mobile}
            </p>
            <p>
              <strong>City:</strong> {c.city}
            </p>
          </div>
        ))}
      </div>

      {/* ================= SUBSCRIBERS ================= */}

      <div className="adminSection">
        <h2>Subscribers</h2>

        {subs.map((s) => (
          <div key={s._id} className="infoCard">
            {s.email}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
