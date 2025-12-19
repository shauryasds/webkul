import React, { useState, useEffect } from "react";
import api from "../api";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [editField, setEditField] = useState(null);
  const [newPost, setNewPost] = useState({ description: "", image: null });

  const BASE_URL = "http://localhost:8000";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profRes, postRes] = await Promise.all([
          api.get("accounts/profile/"),
          api.get("posts/"),
        ]);
        setProfile(profRes.data);
        setPosts(postRes.data);
      } catch {
        alert("Error loading data");
      }
    };
    fetchData();
  }, []);

  // Universal Update Function (Handles text and files)
  const updateProfile = async (field, value) => {
    try {
      const formData = new FormData();
      if (field === "profile_picture") {
        formData.append("profile_picture", value);
      } else {
        formData.append(field, value);
      }

      const { data } = await api.patch("accounts/profile/", formData);
      setProfile(data);
      setEditField(null);
    } catch {
      alert("Update failed");
    }
  };

  const handleAddPost = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("description", newPost.description);
    if (newPost.image) formData.append("image", newPost.image);

    try {
      const { data } = await api.post("posts/", formData);
      setPosts([data, ...posts]);
      setNewPost({ description: "", image: null });
    } catch {
      alert("Failed to post");
    }
  };

  const handlePostAction = async (id, action) => {
    try {
      await api.patch(`posts/${id}/${action}/`);
      const { data } = await api.get("posts/"); // Refresh feed
      setPosts(data);
    } catch {
      alert("Action failed");
    }
  };

  if (!profile) return <div className="text-center mt-16">Loading...</div>;

  // Helper to format URLs
  const getImgUrl = (path) =>
    path?.startsWith("http") ? path : `${BASE_URL}${path}`;

  return (
    <div className="min-h-screen flex bg-gray-200 p-6 gap-6">
      {/* Left Sidebar */}
      <div className="w-80 space-y-4">
        <h1 className="text-2xl font-bold">Social Network</h1>
        <div className="bg-white p-6 rounded-lg shadow flex flex-col items-center">
          <div className="relative mb-4">
            <img
              src={
                profile.profile_picture
                  ? getImgUrl(profile.profile_picture)
                  : "/default_avatar.png"
              }
              className="w-24 h-24 rounded-full object-cover"
              alt="Profile"
            />
            <label className="absolute bottom-0 right-0 bg-white border rounded-full p-1 cursor-pointer shadow">
              ✏️{" "}
              <input
                type="file"
                className="hidden"
                onChange={(e) =>
                  updateProfile("profile_picture", e.target.files[0])
                }
              />
            </label>
          </div>

          {editField === "full_name" ? (
            <input
              autoFocus
              className="border rounded px-2 py-1 text-center font-semibold"
              defaultValue={profile.full_name}
              onBlur={(e) => updateProfile("full_name", e.target.value)}
            />
          ) : (
            <h2
              className="text-xl font-semibold cursor-pointer"
              onClick={() => setEditField("full_name")}
            >
              {profile.full_name} ✏️
            </h2>
          )}

          <p className="text-sm text-gray-600 mb-2">{profile.email}</p>

          <input
            type="date"
            className="bg-gray-100 border px-3 py-1 rounded text-sm"
            value={profile.date_of_birth || ""}
            onChange={(e) => updateProfile("date_of_birth", e.target.value)}
          />

          <button
            className="mt-4 text-blue-600 text-sm"
            onClick={() => {
              navigator.clipboard.writeText(
                `${window.location.origin}/share/${profile.share_token}/`
              );
              alert("Copied!");
            }}
          >
            Share Profile
          </button>
        </div>
      </div>

      {/* Right Main */}
      <div className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h3 className="text-xl font-semibold">Add Post</h3>
          <form onSubmit={handleAddPost} className="space-y-4">
            <textarea
              className="w-full border rounded-lg p-3 resize-none"
              placeholder="What's on your mind?"
              value={newPost.description}
              onChange={(e) =>
                setNewPost({ ...newPost, description: e.target.value })
              }
            />

            {newPost.image && (
              <img
                src={URL.createObjectURL(newPost.image)}
                className="rounded-lg max-h-64"
                alt="preview"
              />
            )}

            <div className="flex justify-between items-center">
              <button
                disabled={!newPost.description}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50"
              >
                Post
              </button>
              <label className="cursor-pointer text-blue-600 font-medium">
                📷 Add Image{" "}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) =>
                    setNewPost({ ...newPost, image: e.target.files[0] })
                  }
                />
              </label>
            </div>
          </form>
        </div>

        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-lg shadow relative space-y-3"
          >
            <button
              className="absolute top-3 right-3 text-red-500"
              onClick={() =>
                api
                  .delete(`posts/${post.id}/`)
                  .then(() => setPosts(posts.filter((p) => p.id !== post.id)))
              }
            >
              ❌
            </button>
            <div className="flex items-center space-x-3">
              <img
                src={
                  profile.profile_picture
                    ? getImgUrl(profile.profile_picture)
                    : "/default_avatar.png"
                }
                className="w-10 h-10 rounded-full object-cover"
                alt="user"
              />
              <div>
                <p className="font-semibold">{profile.full_name}</p>
                <p className="text-xs text-gray-500">
                  {new Date(post.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
            <p>{post.description}</p>
            {post.image && (
              <img
                src={getImgUrl(post.image)}
                className="rounded-lg max-h-80 w-full object-contain"
                alt="post"
              />
            )}
            <div className="flex space-x-6 border-t pt-3">
              <button onClick={() => handlePostAction(post.id, "like")}>
                👍 Like {post.likes}
              </button>
              <button onClick={() => handlePostAction(post.id, "dislike")}>
                👎 Dislike {post.dislikes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;
