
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

// REUSABLE POST COMPONENT
function PostCard({ post }) {
  const dispatch = useDispatch();

  const users = useSelector(
    state => state.social.users
  );

  const author = users.find(
    user => user.id === post.userId
  );

  const reactions = ["👍", "❤️", "😂", "👏", "🔥"];

  return (
    <article className="post-card">
      <h2>{post.title}</h2>

      <p>Author: {author?.name}</p>

      <p>{post.content}</p>

      <div className="reactions">
        {reactions.map((emoji, index) => (
          <button
            key={index}
            onClick={() =>
              dispatch(
                reactToPost({
                  id: post.id,
                  index
                })
              )
            }
          >
            {emoji} {post.reactions[index]}
          </button>
        ))}
      </div>

      <Link
        className="button"
        to={`/posts/${post.id}`}
      >
        View Post
      </Link>
    </article>
  );
}

// POSTS / HOME PAGE
function Home() {
  const dispatch = useDispatch();

  const posts = useSelector(
    state => state.social.posts
  );

  const users = useSelector(
    state => state.social.users
  );

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !author ||
      !content.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addPost({
        title: title.trim(),
        userId: author,
        content: content.trim()
      })
    );

    setTitle("");
    setAuthor("");
    setContent("");
  };

  return (
    <div>
      <h2>Posts</h2>

      {/* CREATE POST FORM */}
      <form
        className="create-form"
        onSubmit={handleSubmit}
      >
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
            <option
              key={user.id}
              value={user.id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <textarea
          id="postContent"
          placeholder="Write your post"
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <button type="submit">
          Add Post
        </button>
      </form>

      {/* POSTS LIST */}
      <div className="posts-list">

        <h2>Latest Posts</h2>

        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}

      </div>
    </div>
  );
}

// USERS PAGE
function Users() {
  const users = useSelector(
    state => state.social.users
  );

  return (
    <div>
      <h2>Users</h2>

      <ul className="users-list">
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

// INDIVIDUAL USER POSTS
function UserPosts() {
  const { userId } = useParams();

  const users = useSelector(
    state => state.social.users
  );

  const posts = useSelector(
    state => state.social.posts
  );

  const user = users.find(
    item => item.id === userId
  );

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

// NOTIFICATIONS PAGE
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
        onClick={() =>
          dispatch(refreshNotifications())
        }
      >
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {notifications.map((item, index) => (
          <div key={index}>
            {item}
          </div>
        ))}
      </section>
    </div>
  );
}

// POST DETAILS AND EDIT PAGE
function PostDetails() {
  const { postId } = useParams();

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const post = useSelector(state =>
    state.social.posts.find(
      item => item.id === postId
    )
  );

  const users = useSelector(
    state => state.social.users
  );

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(
    post?.title || ""
  );

  const [content, setContent] = useState(
    post?.content || ""
  );

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const author = users.find(
    user => user.id === post.userId
  );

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

          <button
            className="button"
            onClick={handleSave}
          >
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

// ABOUT PAGE
function About() {
  return (
    <div>
      <h2>About GenZ</h2>
      <p>Welcome to GenZ Social Media App.</p>
    </div>
  );
}

// MAIN APP COMPONENT
function App() {
  return (
    <div className="App">

      <h1>GenZ</h1>

      <nav>
        <Link to="/">Posts</Link>
        <Link to="/users">Users</Link>
        <Link to="/notifications">Notifications</Link>
        <Link to="/about">About</Link>
      </nav>

      <main>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/users"
            element={<Users />}
          />

          <Route
            path="/users/:userId"
            element={<UserPosts />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/posts/:postId"
            element={<PostDetails />}
          />

          <Route
            path="/about"
            element={<About />}
          />

        </Routes>
      </main>

    </div>
  );
}

export default App;
