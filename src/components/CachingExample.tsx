import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

function PostList() {
  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
      );
      return response.json();
    },
    staleTime: 1000 * 60,
    gcTime: 1000 * 5,
    // refetchOnWindowFocus: true,
    // refetchOnReconnect: true,
    // refetchInterval: 1000 * 3,
  });

  return (
    <div>
      {isLoading && <p>Loading posts...</p>}
      {error && <p>Error fetching posts.</p>}
      {isFetching && <p>Fetching posts...</p>}
      {data && (
        <ul>
          {data.map((post: { id: number; title: string }) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CachingExample() {
  const [showPosts, setShowPosts] = useState(true);

  const queryClient = useQueryClient();

  const invalidateQuery = () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
    // Implementation for invalidating the query
  };

  return (
    <div className="section">
      <h2>3. Caching</h2>
      <p>
        Toggle this component off and on to shw that Tanstack Query keeps dat in
        cache.
      </p>
      <button onClick={invalidateQuery}>invalidate Query</button>

      <button onClick={() => setShowPosts((prev) => !prev)}>
        {showPosts ? "Unmount Component" : "Mount Component"}
      </button>

      {showPosts && <PostList />}
    </div>
  );
}

export default CachingExample;
