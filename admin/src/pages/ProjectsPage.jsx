import { useEffect, useState } from "react";
import Comments from "../components/Comments";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [image, setImage] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const isAdmin = user?.role === "admin";

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/projects");
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async () => {
    if (!title.trim() || !description.trim()) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("github", github);
    formData.append("demo", demo);
    if (image) formData.append("image", image);

    await fetch("http://localhost:5000/projects", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    reset();
    fetchProjects();
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("github", github);
    formData.append("demo", demo);
    if (image) formData.append("image", image);

    await fetch(`http://localhost:5000/projects/${editingId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    reset();
    fetchProjects();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/projects/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchProjects();
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setTitle(p.title || "");
    setDescription(p.description || "");
    setGithub(p.github || "");
    setDemo(p.demo || "");
    setImage(null);
  };

  const reset = () => {
    setTitle("");
    setDescription("");
    setGithub("");
    setDemo("");
    setImage(null);
    setEditingId(null);
  };

  return (
    <div className="text-white max-w-6xl mx-auto p-6">

      <h2 className="text-xl mb-4">📁 Projects</h2>

      {isAdmin && (
        <div className="bg-[#2b2d31] border border-[#1e1f22] p-4 rounded-lg mb-6">
          <div className="grid gap-3">

            <input
              className="w-full p-2 bg-[#1e1f22] rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
            />

            <textarea
              className="w-full p-2 bg-[#1e1f22] rounded min-h-[110px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
            />

            <input
              className="w-full p-2 bg-[#1e1f22] rounded"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="GitHub link"
            />

            <input
              className="w-full p-2 bg-[#1e1f22] rounded"
              value={demo}
              onChange={(e) => setDemo(e.target.value)}
              placeholder="Live / Demo link"
            />

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full p-2 bg-[#1e1f22] rounded"
            />

            <div className="flex gap-2">
              <button
                onClick={editingId ? handleUpdate : handleCreate}
                className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500"
              >
                {editingId ? "Update" : "Create"}
              </button>

              {editingId && (
                <button
                  onClick={reset}
                  className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p._id}
            className="bg-[#2b2d31] border border-[#1e1f22] rounded-xl overflow-hidden"
          >

            {p.image ? (
              <div className="w-full h-[260px] bg-[#1e1f22]">
                <img
                  src={`http://localhost:5000/uploads/${p.image}`}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-[260px] bg-[#1e1f22] flex items-center justify-center text-gray-500">
                No image
              </div>
            )}

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.title}</h3>

                {isAdmin && (
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => startEdit(p)}
                      className="bg-yellow-500 px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(p._id)}
                      className="bg-red-600 px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              <p className="text-gray-400 mt-3 whitespace-pre-line">
                {p.description}
              </p>

              <div className="flex gap-3 mt-4 flex-wrap">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1e1f22] hover:bg-[#2f3136] px-4 py-2 rounded-md text-sm"
                  >
                    GitHub
                  </a>
                )}

                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#5865f2] hover:bg-[#4752c4] px-4 py-2 rounded-md text-sm"
                  >
                    Live Demo
                  </a>
                )}
              </div>

              <div className="mt-5 border-t border-[#1e1f22] pt-4">
                <Comments projectId={p._id} />
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}