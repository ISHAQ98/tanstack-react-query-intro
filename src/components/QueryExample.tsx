import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function fetchPosts() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  return response.json();
}

function QueryExample() {
  const [isLoadingData, setIsLoadingData] = useState(false);
  const {
    data: posts,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    enabled: isLoadingData,
  });
  return (
    <div className="section">
      <h2>1. Intro and setup</h2>
      <p>This is our first query without TansStack Query.</p>
      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong</p>}

      <button onClick={() => setIsLoadingData(true)}>Load more</button>
      <button onClick={() => refetch()}>Refetch</button>
      {posts &&
        posts?.map((post: Post) => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
}
export default QueryExample;
