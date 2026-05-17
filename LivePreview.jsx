import React, { useState } from "react";

function LivePreview() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Live Preview Input</h1>

      <input
        type="text"
        placeholder="Type here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Preview: {text}</p>
    </div>
  );
}

export default LivePreview;