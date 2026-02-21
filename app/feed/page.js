"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Feed() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    } else {
      fetchPosts(token);
    }
  }, []);

  const fetchPosts = async (token) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/posts/feed`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();
    setPosts(data);
  };

  const createPost = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/posts`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      }
    );

    if (res.ok) {
      setContent("");
      fetchPosts(token);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-xl border-x border-gray-700 min-h-screen">

        {/* Header */}
        <div className="p-4 border-b border-gray-700 flex justify-between">
          <h1 className="text-xl font-bold">Pulse</h1>
          <button onClick={logout} className="text-red-400">
            Logout
          </button>
        </div>

        {/* Create Post */}
        <div className="p-4 border-b border-gray-700">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            className="w-full bg-black border border-gray-600 p-3 rounded text-white"
          />
          <button
            onClick={createPost}
            className="mt-2 bg-white text-black px-4 py-2 rounded"
          >
            Post
          </button>
        </div>

        {/* Feed */}
        <div>
          {posts.map((post) => (
            <div
              key={post.id}
              className="p-4 border-b border-gray-700"
            >
              <p className="font-bold">@{post.username}</p>
              <p className="mt-2">{post.content}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}