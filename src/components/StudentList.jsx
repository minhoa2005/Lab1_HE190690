import React, { useState } from "react";
import FriendItem from "./FriendItem";
import friends from "../datas/friends";

export default function StudentList() {
  const [data, setData] = useState(friends);
  const handleFollow = (id) => {
    const datas = data.map((f) => {
      if (f.id === id) {
        f.isFollowing = !f.isFollowing;
      }
      return f;
    });
    console.log(datas);
    setData((prev) =>
      prev.map((f) => {
        if (f.id === id) {
          f.isFollowing = !f.isFollowing;
        }
        return f;
      }),
    );
  };
  return (
    <div>
      <h1>My Friends</h1>
      <p>Total friends: {data.filter((f) => f.isFollowing).length}</p>
      <div>
        {data.map((f) => (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <p style={{ fontWeight: "bold" }}>
              {f.name} - {f.age} - {f.address}
            </p>
            <button
              style={{ height: "50%" }}
              onClick={() => handleFollow(f.id)}
            >
              {f.isFollowing ? "Unfollow" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
