import React from "react";

function PostCard({ post, index, editPost, deletePost }) {
  return (
    <div className="card">
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>{post.date}</small>
      <br />
      <button onClick={() => editPost(index)}>Edit</button>
      <button onClick={() => deletePost(index)}>Delete</button>
    </div>
  );
}

export default PostCard;
