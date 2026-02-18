import { useState } from "react";

function App() {
  const [liked, setLiked] = useState(false);

  return (
    <div>
      
      <button onClick={() => setLiked(true)}>
        Like
      </button>

      
      {liked && <p>You liked this.</p>}
    </div>
  );
}

export default App;
