import { useState, useRef } from "react";

function FocusInput() {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  function handleClearAndFocus() {
    setText("");
    inputRef.current.focus();
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={text}
        placeholder="Type your name here..."
        onChange={(e) => setText(e.target.value)}
      />

      <button type="button" onClick={handleFocus}>
        Focus Input
      </button>

      <button type="button" onClick={handleClearAndFocus}>
        Clear &amp; Focus
      </button>

      <p>Character Count: {text.length}</p>
      <p>Preview: {text}</p>
    </div>
  );
}

export default FocusInput;