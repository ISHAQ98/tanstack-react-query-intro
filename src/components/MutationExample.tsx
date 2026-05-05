import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

type NewPost = {
  title: string;
  body: string;
  userId: number;
};

async function createPost(newPost: NewPost) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPost),
  });

  return response.json();
}

// createPost({ title: "foo", body: "bar", userId: 1 });
function MutationExample() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  // const [isLoadingData, setIsLoadingData] = useState(false);

  const {
    mutate,
    data: newPost,
    isPending,
    isError,
    error,
  } = useMutation({ mutationFn: createPost });
  return (
    <div className="section">
      <h2>2. Mutations</h2>
      <p>
        Mutation are a way to modify data on the server like creating, updating,
        or deleting records.
      </p>

      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Post body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button onClick={() => mutate({ title, body, userId: 1 })}>
        Create Post
      </button>
      {isPending && <p>Creating post...</p>}
      {isError && <p>Error creating post.</p>}
      {newPost && (
        <div className="card">
          <h3>{newPost.title}</h3>
          <p>{newPost.body}</p>
        </div>
      )}
    </div>
  );
}

export default MutationExample;
