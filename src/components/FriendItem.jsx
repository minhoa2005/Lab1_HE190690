import React from "react";
import studentProfile from "../datas/student";

export default function FriendItem({ isOnline }) {
  return (
    <div style={{ display: "flex", gap: "5%" }}>
      <div
        style={{
          width: "38%",
          height: "auto",
          position: "relative",
        }}
      >
        <img
          src="smile.png"
          alt="1"
          style={{
            borderRadius: "100%",
            border: "2px solid black",
            width: "100%",
            height: "auto",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "70%",
            left: "60%",
          }}
        >
          <p
            style={{
              backgroundColor: "green",
              borderRadius: "20px",
              padding: "10px",
              fontWeight: "bold",
            }}
          >
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>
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
