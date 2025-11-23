import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <header className="header">
        <h1>Global Markets Position</h1>
        <p className="subtitle">Real-time overview of your currency assets</p>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;
