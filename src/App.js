import React, { useState, useEffect } from "react";
import "./App.css";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts"));
    if (savedPosts) setPosts(savedPosts);
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = () => {
    if (!title || !content) return;

    const newPost = {
      title,
      content,
      date: new Date().toLocaleString(),
    };

    if (editIndex !== null) {
      const updated = [...posts];
      updated[editIndex] = newPost;
      setPosts(updated);
      setEditIndex(null);
    } else {
      setPosts([...posts, newPost]);
    }

    setTitle("");
    setContent("");
  };

  const deletePost = (index) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const editPost = (index) => {
    setTitle(posts[index].title);
    setContent(posts[index].content);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>Blog App</h2>

      <PostForm
        title={title}
        content={content}
        setTitle={setTitle}
        setContent={setContent}
        addPost={addPost}
        editIndex={editIndex}
      />

      <PostList
        posts={posts}
        editPost={editPost}
        deletePost={deletePost}
      />
    </div>
  );
}

export default App;
