import { useEffect, useState } from "react";

export default function Comments({ projectId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const isLoggedIn = !!token && !!user;
  const isModOrAdmin =
    user?.role === "admin" || user?.role === "moderator";

  const fetchComments = async () => {
    if (!projectId) return;

    try {
      const res = await fetch(`http://localhost:5000/comments/${projectId}`);
      const data = await res.json();
      setComments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [projectId]);

  const sendComment = async () => {
    if (!isLoggedIn) {
      alert("You must be logged in to write a comment");
      return;
    }

    if (!text.trim()) return;

    await fetch("http://localhost:5000/comments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        text,
        projectId,
      }),
    });

    setText("");
    fetchComments();
  };

  const deleteComment = async (id) => {
    await fetch(`http://localhost:5000/comments/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchComments();
  };

  return (
    <div className="mt-4">

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            isLoggedIn
              ? "Write a comment..."
              : "Login to write a comment..."
          }
          disabled={!isLoggedIn}
          className="
            flex-1 px-3 py-2
            bg-[#1e1f22]
            border border-[#2b2d31]
            rounded-md
            text-white
            outline-none
            focus:border-[#5865f2]
          "
        />

        <button
          onClick={sendComment}
          disabled={!isLoggedIn}
          className="px-3 py-2 bg-[#5865f2] hover:bg-[#4752c4] rounded-md disabled:opacity-50"
        >
          Send
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">

        {comments.map((c) => (
          <div
            key={c._id}
            className="
              bg-[#2b2d31]
              border border-[#1e1f22]
              rounded-md
              p-3
              flex justify-between
              items-start
            "
          >
            <div>
              <p className="text-sm font-semibold text-white">
                {c.user?.name || "Unknown user"}
              </p>

              <p className="text-sm text-gray-300 mt-1 break-words">
                {c.text}
              </p>
            </div>

            {isModOrAdmin && (
              <button
                onClick={() => deleteComment(c._id)}
                className="
                  text-xs text-red-400
                  hover:text-red-300
                  ml-3 shrink-0
                "
              >
                delete
              </button>
            )}
          </div>
        ))}

      </div>
    </div>
  );
}