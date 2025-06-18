import React from "react";
import Header from "./Header";
import FooterBottom from "./Footer"; 

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header fixed on top */}
      <Header />

      {/* Main content  */}
      <main className="flex-grow pt-16 px-4 max-w-screen-xl mx-auto w-full">
        {children}
      </main>

      {/* Footer at the bottom */}
      <FooterBottom />
    </div>
  );
};

export default Layout;
