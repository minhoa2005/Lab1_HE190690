import logo from "./logo.svg";
import "./App.css";
import FriendItem from "./components/FriendItem";
import StudentProfile from "./components/StudentProfile";
import StudentList from "./components/StudentList";
import studentProfile from "./datas/student";
import { useState } from "react";

function App() {
  const [online, setOnline] = useState(studentProfile.isOnline);
  const handleSetOnline = () => {
    setOnline(!online);
  };
  return (
    <div class="App">
      <div style={{ padding: "30px", border: "1px solid black" }}>
        <FriendItem isOnline={online} />
        <StudentProfile online={online} setOnline={handleSetOnline} />
        <StudentList />
      </div>
    </div>
  );
}

export default App;
