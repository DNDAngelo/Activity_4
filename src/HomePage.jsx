import { useEffect } from "react";

function HomePage() {
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Home</h1>

      <p className="mb-2">
        <b>Conditional Rendering</b>
      </p>

      <p className="mb-2">
        <b>useEffect</b> 
      </p>

      <p>
        <b>Routing</b>
      </p>
    </div>
  );
}

export default HomePage;
