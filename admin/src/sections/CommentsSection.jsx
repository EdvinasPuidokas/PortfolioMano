import { useEffect, useState } from "react";

export default function CommentsSection() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/comments")
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Comments</h2>

      {comments.length === 0 && <p>No comments</p>}

      {comments.map((c) => (
        <div key={c._id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>{c.user?.name}</b></p>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}