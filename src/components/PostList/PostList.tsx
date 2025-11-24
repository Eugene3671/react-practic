import type { Post } from "../../type";

interface PostListProp {
  posts: Post[];
}

export function PostList({ posts }: PostListProp) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
