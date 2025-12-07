import React from 'react';
import Chatbot from '@site/src/components/Chatbot';

// Default Docusaurus Root component (can be an empty fragment if not extending much)
function Root({ children }) {
  return (
    <>
      {children}
      <Chatbot />
    </>
  );
}

export default Root;
