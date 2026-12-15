import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import Editor from "./components/editor/Editor"

function App() { 
  return (
    <main className="container">
      <Editor />
    </main>
  );
}

export default App;
