import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

const SharedProfilePage = () => {
  const { token } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSharedProfile = async () => {
      try {
        const { data } = await api.get(`accounts/share/${token}/`);

        setProfile({
          ...data,
          profile_picture: data.profile_picture
            ? `http://localhost:8000${data.profile_picture}`
            : "/default_avatar.png",
        });

      } catch (error) {
        console.error(error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    loadSharedProfile();
  }, [token]);

  if (loading)
    return <div className="text-center mt-20 text-lg">Loading profile...</div>;

  if (!profile)
    return (
      <div className="text-center mt-20 text-red-600 text-lg">
        Invalid or expired profile link.
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg text-center">
        <img
          src={profile.profile_picture}
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border shadow"
        />

        <h1 className="text-2xl font-bold">{profile.full_name}</h1>
        <p className="text-gray-600 mt-1">{profile.email}</p>

        <p className="mt-4 bg-gray-100 border px-4 py-2 rounded inline-block">
          <span className="font-semibold">DOB:</span>{" "}
          {new Date(profile.date_of_birth).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </p>

        <p className="mt-6 text-gray-400 text-sm">
          Shared Profile — read-only view
        </p>
      </div>
    </div>
  );
};

export default SharedProfilePage;
