import React from "react";
import PostCard from "./PostCard";

function PostList({ posts, editPost, deletePost }) {
  return (
    <div className="posts">
      {posts.map((post, index) => (
        <PostCard
          key={index}
          post={post}
          index={index}
          editPost={editPost}
          deletePost={deletePost}
        />
      ))}
    </div>
  );
}

export default PostList;
