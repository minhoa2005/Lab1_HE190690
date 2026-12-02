import React, { useState } from "react";
import studentProfile from "../datas/student";

export default function StudentProfile({ online, setOnline }) {
  return (
    <div style={{ textAlign: "left" }}>
      <div>
        <h3>Information</h3>
        <p>{`${studentProfile.fullName} (${studentProfile.studentId}) - ${studentProfile.className} subject ${studentProfile.subject}`}</p>
        <p>
          <span style={{ fontWeight: "bold" }}>Class: </span>
          {studentProfile.className}
        </p>
        <p>
          <span style={{ fontWeight: "bold" }}>Subject: </span>
          {studentProfile.subject}
        </p>
      </div>
      <div>
        <h3 style={{ marginBottom: "0" }}>Hobbies</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          {(studentProfile?.hobbies || []).map((h) => (
            <p>{h}</p>
          ))}
        </div>
      </div>
      <div>
        <h3>Current Student Status</h3>
        <p>
          {online
            ? "Online - Student is available now"
            : "Offline - Student is not available now"}
        </p>
        <button
          style={{ padding: "10px", borderRadius: "10px" }}
          onClick={setOnline}
        >
          Switch to {online ? "Offline" : "Online"}
        </button>
      </div>
    </div>
  );
}
