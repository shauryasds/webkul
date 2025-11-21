import React, { useState, useEffect } from "react";
import api from "../api";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [editField, setEditField] = useState(null);
  const [tempProfile, setTempProfile] = useState({});
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ description: "", image: null });

  // Load profile and posts
  useEffect(() => {
    const init = async () => {
      try {
        const { data: profileData } = await api.get("accounts/profile/");
        console.log(profileData)
        setProfile({
          ...profileData,
          profile_picture: profileData.profile_picture
            ? `http://localhost:8000${profileData.profile_picture}`
            : null,
        });
        setTempProfile({
          ...profileData,
          profile_picture: profileData.profile_picture
            ? `http://localhost:8000${profileData.profile_picture}`
            : null,
        });

        const { data: postsData } = await api.get("posts/");
        setPosts(postsData);
      } catch {
        alert("Failed to load profile or posts.");
      }
    };
    init();
  }, []);

  // Profile picture update
  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setTempProfile((prev) => ({ ...prev, profile_picture: file }));

    try {
      const formData = new FormData();
      formData.append("profile_picture", file);

      const { data } = await api.patch("accounts/profile/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProfile({
        ...profile,
        profile_picture: `http://localhost:8000${data.profile_picture}`,
      });
      setTempProfile({
        ...tempProfile,
        profile_picture: `http://localhost:8000${data.profile_picture}`,
      });
      setEditField(null);
    } catch {
      alert("Failed to update profile picture.");
    }
  };

  // Generic profile field update
  const updateProfileField = async (field) => {
    try {
      let payload;
      if (field === "profile_picture" && tempProfile.profile_picture instanceof File) {
        payload = new FormData();
        payload.append(field, tempProfile.profile_picture);
        const { data } = await api.patch("accounts/profile/", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setProfile({ ...profile, ...data });
        setTempProfile({ ...tempProfile, ...data });
      } else {
        payload = { [field]: tempProfile[field] };
        const { data } = await api.patch("accounts/profile/", payload);
        setProfile({ ...profile, ...data });
        setTempProfile({ ...tempProfile, ...data });
      }
      setEditField(null);
    } catch {
      alert("Failed to update profile.");
    }
  };

  // Add new post
  const handleAddPost = async (e) => {
    e.preventDefault();
    if (!newPost.description) return;

    const formData = new FormData();
    formData.append("description", newPost.description);
    if (newPost.image) formData.append("image", newPost.image);

    try {
      const { data } = await api.post("posts/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPosts([data, ...posts]);
      setNewPost({ description: "", image: null });
    } catch {
      alert("Failed to add post.");
    }
  };

  // Like / Dislike post
  const handlePostInteraction = async (postId, action) => {
    try {
      await api.patch(`posts/${postId}/${action}/`);
      const { data } = await api.get("posts/");
      setPosts(data);
    } catch {
      alert(`Failed to ${action} post.`);
    }
  };

  // Delete post
  const handleDeletePost = async (postId) => {
    try {
      await api.delete(`posts/${postId}/`);
      setPosts(posts.filter((p) => p.id !== postId));
    } catch {
      alert("Failed to delete post.");
    }
  };

  if (!profile) return <div className="text-center mt-16">Loading profile...</div>;

  return (
    <div className="min-h-screen flex bg-gray-200 p-6 gap-6">
      {/* Left Sidebar */}
      <div className="w-80 space-y-4">
        <h1 className="text-2xl font-bold">Social Network</h1>

        <div className="bg-white p-6 rounded-lg shadow flex flex-col justify-center items-center">
          <div className="relative mb-4 self-center">
            <img
              src={
                tempProfile.profile_picture instanceof File
                  ? URL.createObjectURL(tempProfile.profile_picture)
                  : profile.profile_picture || "/default_avatar.png"
              }
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
            <button
              onClick={() => setEditField("profile_picture")}
              className="absolute bottom-0 right-0 bg-white border border-gray-300 rounded-full p-1 text-sm hover:bg-gray-100"
            >
              ✏️
            </button>
            {editField === "profile_picture" && (
              <input
                type="file"
                accept="image/*"
                onChange={handleProfilePictureChange}
                className="mt-2 text-sm w-full bg-gray-100 p-4 rounded-full "
              />
            )}
          </div>

          {/* Full Name */}
          {editField === "full_name" ? (
            <input
              type="text"
              value={tempProfile.full_name || ""}
              onChange={(e) =>
                setTempProfile({ ...tempProfile, full_name: e.target.value })
              }
              onBlur={() => updateProfileField("full_name")}
              className="border rounded px-2 py-1 text-lg font-semibold w-full mb-1"
              autoFocus
            />
          ) : (
            <h2
              className="text-xl font-semibold cursor-pointer flex items-center"
              onClick={() => setEditField("full_name")}
            >
              {profile.full_name} <span className="ml-1 text-gray-500">✏️</span>
            </h2>
          )}
          <p className="text-sm text-gray-600 mb-2">{profile.email}</p>

          {/* DOB */}
          {editField === "date_of_birth" ? (
            <input
              type="date"
              value={tempProfile.date_of_birth || ""}
              onChange={(e) =>
                setTempProfile({ ...tempProfile, date_of_birth: e.target.value })
              }
              onBlur={() => updateProfileField("date_of_birth")}
              className="border rounded px-2 py-1 w-full"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setEditField("date_of_birth")}
              className="bg-gray-100 border border-gray-300 px-3 py-1 rounded text-sm hover:bg-gray-200"
            >
              DOB -{" "}
              {new Date(profile.date_of_birth).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </button>
          )}

          <button
            className="mt-4 text-blue-600 text-sm hover:underline"
            onClick={async () => {
    try {
      await navigator.clipboard.writeText(`http://localhost:5173/share/${profile.share_token}/`);
      alert('copied')
      
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  }}
          >
            Share Profile
          </button>
        </div>
      </div>

      {/* Right Main */}
      <div className="flex-1 space-y-6">
        {/* Add Post */}
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <h3 className="text-xl font-semibold">Add Post</h3>
          <form onSubmit={handleAddPost} className="space-y-4">
            <textarea
              placeholder="Add your post..."
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-600 resize-none"
              value={newPost.description}
              onChange={(e) =>
                setNewPost({ ...newPost, description: e.target.value })
              }
              rows={3}
            />

            {newPost.image && (
              <div className="relative max-w-full">
                <img
                  src={URL.createObjectURL(newPost.image)}
                  alt="Preview"
                  className="rounded-lg max-h-64 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setNewPost({ ...newPost, image: null })}
                  className="absolute top-2 right-2 bg-gray-600 bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-75"
                >
                  ❌
                </button>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={!newPost.description}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 hover:bg-blue-700"
              >
                Post
              </button>

              <label className="cursor-pointer text-blue-600 hover:text-blue-800 flex items-center space-x-1 font-medium">
                📷 <span>Add Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setNewPost({ ...newPost, image: e.target.files[0] })
                  }
                  className="hidden"
                />
              </label>
            </div>
          </form>
        </div>

        {/* Posts Feed */}
        {posts.length === 0 ? (
          <p className="text-center text-gray-600">No posts yet!</p>
        ) : (
          posts.map((post) => {
            const userOwnsPost = true;
            return (
              <div
                key={post.id}
                className="bg-white p-6 rounded-lg shadow space-y-3 relative"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={profile.profile_picture || "/default_avatar.png"}
                    alt="User"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{profile.full_name}</p>
                    <p className="text-xs text-gray-500">
                      Posted on -{" "}
                      {new Date(post.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {userOwnsPost && (
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="absolute top-3 right-3 text-red-500 font-bold"
                  >
                    ❌
                  </button>
                )}

                <p className="text-gray-800">{post.description}</p>
                {post.image && (
                  <img
                    src={`http://localhost:8000${post.image}`}
                    alt="Post"
                    className="rounded-lg max-h-80 w-full object-contain mt-2"
                  />
                )}

                <div className="flex space-x-6 border-t pt-3 mt-3">
                  <button
                    className="flex items-center space-x-1 text-blue-600 font-medium hover:text-blue-700"
                    onClick={() => handlePostInteraction(post.id, "like")}
                  >
                    👍 <span>Like {post.likes || 0}</span>
                  </button>
                  <button
                    className="flex items-center space-x-1 text-red-600 font-medium hover:text-red-700"
                    onClick={() => handlePostInteraction(post.id, "dislike")}
                  >
                    👎 <span>Dislikes {post.dislikes || 0}</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
