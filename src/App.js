import "./App.css";
import Home from "./Pages/Home/Home";
import StoreNavbar from "./Components/NavBar/Navbar";

function App() {
  return (
    <div style={{ overflow: "hidden" }}>
      <StoreNavbar />
      <Home />
    </div>
  );
}

export default App;
