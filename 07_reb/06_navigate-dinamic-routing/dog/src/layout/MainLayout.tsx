//import React from "react";
import { Outlet } from "react-router-dom";
const MainLayout = () => {
  return (
    <>
      <main className="p-3">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
