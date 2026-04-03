import { useState, useEffect } from 'react';

const MyComponent = () => {
  const [count, setCount] = useState(0);

  // Mounting & Unmounting
  useEffect(() => {
    console.log('Component Mounted');

    return () => {
      console.log('Component will unmount');
    };
  }, []);

    // Updating
  useEffect(() => {
    console.log('Count updated:', count);
  }, [count]);
    return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default MyComponent;