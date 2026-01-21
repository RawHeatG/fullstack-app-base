import { useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get("/api/");
        console.log(res.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchContent();
  }, []);

  return (
    <>
      <h1>App</h1>
    </>
  );
}

export default App;
