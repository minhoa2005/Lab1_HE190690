import React from "react";
import studentProfile from "../datas/student";

export default function FriendItem() {
  return (
    <div style={{ display: "flex", gap: "2%" }}>
      <img
        src="smile.png"
        alt="1"
        style={{
          borderRadius: "100%",
          border: "2px solid black",
          width: "40%",
          height: "auto",
        }}
      />
      <div style={{ textAlign: "left" }}>
        <h1 style={{ marginBottom: "0" }}>{studentProfile.fullName}</h1>
        <p style={{ fontSize: "18px", marginTop: "0" }}>Student Profile Card</p>
        <p style={{ fontSize: "18px", marginTop: "0" }}>
          <span style={{ fontWeight: "bold" }}>Student ID: </span>
          {studentProfile.studentId}
        </p>
      </div>
    </div>
  );
}
