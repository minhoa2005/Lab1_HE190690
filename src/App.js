import logo from "./logo.svg";
import "./App.css";
import FriendItem from "./components/FriendItem";
import StudentProfile from "./components/StudentProfile";
import StudentList from "./components/StudentList";

function App() {
  return (
    <div class="App">
      <div>
        <FriendItem />
        <StudentProfile />
        <StudentList />
      </div>
    </div>
  );
}

export default App;
