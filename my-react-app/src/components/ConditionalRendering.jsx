import { useState } from "react";

export default function ConditionalRendering() {
  // Create some condition
  const [isLoggedIn] = useState(false);

  return (
    <div>
      {/* Apply the condition */}
      {isLoggedIn ? (
        // If user is logged in (true)
        <div>
          <p>I've logged in</p>
        </div>
      ) : (
        // If user is not logged in (false)
        <div>
          <p>I haven't logged in</p>
        </div>
      )}
    </div>
  );
}
