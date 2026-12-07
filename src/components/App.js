import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Link,
  Route,
  Switch,
  useHistory,
  useParams,
} from "react-router-dom";
import "./../styles/App.css";

const users = [
  { id: "1", name: "Alex Morgan" },
  { id: "2", name: "Jordan Lee" },
  { id: "3", name: "Taylor Kim" },
];

const initialPosts = [
  {
    id: "1",
    title: "Welcome to GenZ",
    authorId: "1",
    author: "Alex Morgan",
    content: "Share what you are thinking with the community.",
    reactions: [0, 0, 0, 0, 0],
  },
];

function PostForm({ onSave, initialPost }) {
  const [title, setTitle] = useState(initialPost ? initialPost.title : "");
  const [authorId, setAuthorId] = useState(
    initialPost ? initialPost.authorId : users[0].id
  );
  const [content, setContent] = useState(
    initialPost ? initialPost.content : ""
  );

  const submitPost = (event) => {
    event.preventDefault();

    const author = users.find((user) => user.id === authorId);

    onSave({
      title: title.trim(),
      authorId,
      author: author ? author.name : users[0].name,
      content: content.trim(),
    });
  };

  return (
    <form className="post-form" onSubmit={submitPost}>
      <label htmlFor="postTitle">Post Title</label>
      <input
        id="postTitle"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter a post title"
        required
      />

      <label htmlFor="postAuthor">Author</label>
      <select
        id="postAuthor"
        value={authorId}
        onChange={(event) => setAuthorId(event.target.value)}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <label htmlFor="postContent">Post Content</label>
      <textarea
        id="postContent"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Write your post..."
        rows="4"
        required
      />

      <button className="button primary-button" type="submit">
        Save Post
      </button>
    </form>
  );
}

function PostCard({ post, onReact }) {
  const reactions = ["👍", "❤️", "😂", "🎉", "😮"];

  return (
    <article className="post-card">
      <h2>{post.title}</h2>
      <p className="post-author">Posted by {post.author}</p>
      <p>{post.content}</p>

      <div className="reactions" aria-label="Post reactions">
        {reactions.map((reaction, index) => (
          <button
            key={reaction}
            type="button"
            className="reaction-button"
            onClick={() => onReact(post.id, index)}
          >
            {reaction} <span>{post.reactions[index]}</span>
          </button>
        ))}
      </div>

      <Link className="button" to={`/posts/${post.id}`}>
        View Post
      </Link>
    </article>
  );
}

function PostDetails({ posts, updatePost }) {
  const { id } = useParams();
  const history = useHistory();
  const post = posts.find((item) => String(item.id) === String(id));
  const [editing, setEditing] = useState(false);

  if (!post) {
    return (
      <section className="page-panel">
        <h2>Post not found</h2>
        <Link to="/">Back to Posts</Link>
      </section>
    );
  }

  const saveEdit = (values) => {
    updatePost(post.id, values);
    setEditing(false);
  };

  return (
    <article className="post page-panel">
      {editing ? (
        <form
          className="post-form"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            saveEdit({
              title: formData.get("title").trim(),
              content: formData.get("content").trim(),
            });
          }}
        >
          <label htmlFor="postTitle">Post Title</label>
          <input
            id="postTitle"
            name="title"
            type="text"
            defaultValue={post.title}
            required
          />

          <label htmlFor="postContent">Post Content</label>
          <textarea
            id="postContent"
            name="content"
            defaultValue={post.content}
            rows="5"
            required
          />

          <button className="button primary-button" type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <h2>{post.title}</h2>
          <p className="post-author">Posted by {post.author}</p>
          <p>{post.content}</p>

          <button
            className="button primary-button"
            type="button"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
          <button
            className="button secondary-button"
            type="button"
            onClick={() => history.push("/")}
          >
            Back to Posts
          </button>
        </>
      )}
    </article>
  );
}

function AppContent() {
  const history = useHistory();
  const [posts, setPosts] = useState(initialPosts);
  const [notifications, setNotifications] = useState([]);

  const addPost = (values) => {
    const newPost = {
      ...values,
      id: `${Date.now()}-${Math.random()}`,
      reactions: [0, 0, 0, 0, 0],
    };

    setPosts((currentPosts) => [...currentPosts, newPost]);
    history.push("/");
  };

  const updatePost = (postId, values) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId ? { ...post, ...values } : post
      )
    );
  };

  const addReaction = (postId, reactionIndex) => {
    // The fifth reaction intentionally stays at zero.
    if (reactionIndex === 4) return;

    setPosts((currentPosts) =>
      currentPosts.map((post) => {
        if (post.id !== postId) return post;

        const reactions = [...post.reactions];
        reactions[reactionIndex] += 1;

        return { ...post, reactions };
      })
    );
  };

  const refreshNotifications = () => {
    setNotifications([
      "Welcome to GenZ!",
      "Your feed is up to date.",
      "Check out the latest community posts.",
    ]);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>GenZ</h1>

        <nav className="navigation">
          <Link to="/">Posts</Link>
          <Link to="/users">Users</Link>
          <Link to="/notifications">Notifications</Link>
          <Link to="/create">Create Post</Link>
        </nav>
      </header>

      <Switch>
        <Route exact path="/">
          <main className="page-layout">
            <section className="page-panel">
              <h2>Posts</h2>

              <PostForm onSave={addPost} />

              <div className="posts-list">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onReact={addReaction}
                  />
                ))}
              </div>
            </section>
          </main>
        </Route>

        <Route exact path="/create">
          <main className="page-layout">
            <section className="page-panel">
              <h2>Create Post</h2>
              <PostForm onSave={addPost} />
            </section>
          </main>
        </Route>

        <Route exact path="/users">
          <main className="page-layout">
            <section className="page-panel">
              <h2>Users</h2>
              <ul className="users-list">
                {users.map((user) => (
                  <li key={user.id}>
                    <Link to={`/users/${user.id}`}>{user.name}</Link>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </Route>

        <Route
          exact
          path="/users/:userId"
          render={({ match }) => {
            const user = users.find((item) => item.id === match.params.userId);
            const userPosts = posts.filter(
              (post) => post.authorId === match.params.userId
            );

            return (
              <main className="page-layout">
                <section className="page-panel">
                  <h2>{user ? `${user.name}'s Posts` : "User Posts"}</h2>

                  <div className="posts-list">
                    {userPosts.length > 0 ? (
                      userPosts.map((post) => (
                        <article className="post" key={post.id}>
                          <h3>{post.title}</h3>
                          <p>{post.content}</p>
                          <Link className="button" to={`/posts/${post.id}`}>
                            View Post
                          </Link>
                        </article>
                      ))
                    ) : (
                      <article className="post">
                        <h3>{user ? `${user.name}'s post` : "User post"}</h3>
                        <p>This user has no posts yet.</p>
                      </article>
                    )}
                  </div>
                </section>
              </main>
            );
          }}
        />

        <Route exact path="/notifications">
          <main className="page-layout">
            <section className="page-panel">
              <h2>Notifications</h2>
              <button
                type="button"
                className="button primary-button"
                onClick={refreshNotifications}
              >
                Refresh Notifications
              </button>

              <section className="notificationsList">
                {notifications.map((notification, index) => (
                  <div className="notification" key={`${index}-${notification}`}>
                    {notification}
                  </div>
                ))}
              </section>
            </section>
          </main>
        </Route>

        <Route
          exact
          path="/posts/:id"
          render={() => (
            <main className="page-layout">
              <PostDetails posts={posts} updatePost={updatePost} />
            </main>
          )}
        />

        <Route>
          <main className="page-layout">
            <section className="page-panel">
              <h2>Page not found</h2>
              <Link to="/">Go to Posts</Link>
            </section>
          </main>
        </Route>
      </Switch>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
