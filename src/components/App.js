
import React, { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";

import {
  addPost,
  editPost,
  reactToPost,
  refreshNotifications
} from "./store";

// Reusable Post Component
function PostCard({ post }) {
  const dispatch = useDispatch();
  const users = useSelector(state => state.social.users);
  const author = users.find(user => user.id === post.userId);

  return (
    <div className="post-card">
      <h2>{post.title}</h2>
      <p>By: {author?.name}</p>
      <p>{post.content}</p>

      <div className="reactions">
        {["👍", "❤️", "😂", "👏", "🔥"].map((emoji, index) => (
          <button
            key={index}
            onClick={() =>
              dispatch(
                reactToPost({
                  id: post.id,
                  reactionIndex: index
                })
              )
            }
          >
            {emoji} {post.reactions[index]}
          </button>
        ))}
      </div>

      <Link className="button" to={`/posts/${post.id}`}>
        View Post
      </Link>
    </div>
  );
}

// Home Page
function Home() {
  const dispatch = useDispatch();

  const posts = useSelector(state => state.social.posts);
  const users = useSelector(state => state.social.users);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addPost({
        title,
        userId: author,
        content
      })
    );

    setTitle("");
    setAuthor("");
    setContent("");
  };

  return (
    <div>
      <h2>Posts</h2>

      <form onSubmit={handleSubmit} className="create-form">
        <h2>Create Post</h2>

        <input
          id="postTitle"
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <select
          id="postAuthor"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        >
          <option value="">Select Author</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        <textarea
          id="postContent"
          placeholder="Write your post..."
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <button type="submit">Add Post</button>
      </form>

      <div className="posts-list">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

// Users Page
function Users() {
  const users = useSelector(state => state.social.users);

  return (
    <div>
      <h2>Users</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Individual User Posts
function UserPosts() {
  const { userId } = useParams();

  const posts = useSelector(state => state.social.posts);
  const users = useSelector(state => state.social.users);

  const user = users.find(u => u.id === userId);

  const userPosts = posts.filter(
    post => post.userId === userId
  );

  return (
    <div>
      <h2>{user?.name}'s Posts</h2>

      <div className="posts-list">
        {userPosts.map(post => (
          <div className="post" key={post.id}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Notifications Page
function Notifications() {
  const dispatch = useDispatch();

  const notifications = useSelector(
    state => state.social.notifications
  );

  return (
    <div>
      <h2>Notifications</h2>

      <button
        className="button"
        onClick={() => dispatch(refreshNotifications())}
      >
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {notifications.map((notification, index) => (
          <div key={index}>
            {notification}
          </div>
        ))}
      </section>
    </div>
  );
}

// Post Details and Edit
function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const post = useSelector(state =>
    state.social.posts.find(p => p.id === postId)
  );

  const users = useSelector(state => state.social.users);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const author = users.find(u => u.id === post.userId);

  const handleSave = () => {
    dispatch(
      editPost({
        id: postId,
        title,
        content
      })
    );

    setIsEditing(false);
  };

  return (
    <div className="post">
      {isEditing ? (
        <>
          <h2>Edit Post</h2>

          <input
            id="postTitle"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            id="postContent"
            value={content}
            onChange={e => setContent(e.target.value)}
          />

          <button
            className="button"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>

          <button className="button" onClick={handleSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <h2>{post.title}</h2>
          <p>Author: {author?.name}</p>
          <p>{post.content}</p>

          <button
            className="button"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>

          <button
            className="button"
            onClick={() => navigate("/")}
          >
            Back to Posts
          </button>
        </>
      )}
    </div>
  );
}

// Main App
function App() {
  return (
    <div className="App">
      <h1>GenZ</h1>

      <nav>
        <Link to="/">Posts</Link>
        <Link to="/users">Users</Link>
        <Link to="/notifications">Notifications</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:userId" element={<UserPosts />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/posts/:postId" element={<PostDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
