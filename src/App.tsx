import { useEffect, useState } from "react";

export default function App() {
  const [title, setTitle] = useState("Hello World");
  const [desc, setDesc] = useState("This description is managed by React state");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/main.js";
    script.async = true;
    script.onload = () => {
      window.Components?.renderMyCustomTag();
    };
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    window.Components?.renderMyCustomTag();
  }, [title, desc]);

  return (
    <div className="p-4">
      <div className="mb-4 space-y-2">
        <div>
          <label className="block font-bold">Title:</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="border p-1 rounded w-full" />
        </div>
        <div>
          <label className="block font-bold">Description:</label>
          <input type="text" value={desc} onChange={e => setDesc(e.target.value)} className="border p-1 rounded w-full" />
        </div>
      </div>

      <div className="my-tag border p-4 rounded" data-title={title} data-desc={desc}></div>
    </div>
  );
}