

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: "1", name: "John" },
    { id: "2", name: "Sarah" },
    { id: "3", name: "Mike" }
  ],

  posts: [
    {
      id: "101",
      title: "Welcome to GenZ",
      userId: "1",
      content: "Welcome to our social media application!",
      reactions: [0, 0, 0, 0, 0]
    },
    {
      id: "102",
      title: "Learning React",
      userId: "2",
      content: "React makes building user interfaces easy.",
      reactions: [0, 0, 0, 0, 0]
    },
    {
      id: "103",
      title: "JavaScript",
      userId: "3",
      content: "JavaScript is an amazing programming language.",
      reactions: [0, 0, 0, 0, 0]
    }
  ],

  notifications: []
};

const postsSlice = createSlice({
  name: "posts",
  initialState,

  reducers: {
    addPost: (state, action) => {
      state.posts.unshift({
        id: Date.now().toString(),
        title: action.payload.title,
        userId: action.payload.userId,
        content: action.payload.content,
        reactions: [0, 0, 0, 0, 0]
      });
    },

    editPost: (state, action) => {
      const post = state.posts.find(
        (p) => p.id === action.payload.id
      );

      if (post) {
        post.title = action.payload.title;
        post.content = action.payload.content;
      }
    },

    reactToPost: (state, action) => {
      const { id, reactionIndex } = action.payload;

      // Only the first four reaction buttons work.
      if (reactionIndex < 0 || reactionIndex > 3) return;

      const post = state.posts.find((p) => p.id === id);

      if (post) {
        post.reactions[reactionIndex] += 1;
      }
    },

    refreshNotifications: (state) => {
      state.notifications = [
        "John liked your post.",
        "Sarah commented on your post.",
        "Mike started following you."
      ];
    }
  }
});

export const {
  addPost,
  editPost,
  reactToPost,
  refreshNotifications
} = postsSlice.actions;

export default postsSlice.reducer;
