import React, { useEffect, useState } from 'react';

export const CleanUp = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Gắn sự kiện resize
    window.addEventListener('resize', onResize);

    // Cleanup khi unmount
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div>
      <h1>Responsive Example</h1>
      {windowWidth <= 768 ? (
        <button onClick={() => alert('huuuuuuuuuu')}>toggle</button>
      ) : (
        <div>Width greater than 768px — component hidden</div>
      )}
    </div>
  );
};
