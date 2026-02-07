import React from "react";

function PostForm({
  title,
  content,
  setTitle,
  setContent,
  addPost,
  editIndex,
}) {
  return (
    <div className="form">
      <input
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Post Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={addPost}>
        {editIndex !== null ? "Update Post" : "Publish"}
      </button>
    </div>
  );
}

export default PostForm;
