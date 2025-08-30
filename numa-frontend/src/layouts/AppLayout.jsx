// src/layouts/AppLayout.jsx
import React from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import { Outlet } from 'react-router-dom';

const AppLayout = () => {
  return (
    <>
      <Navbar />
      <main className="pt-20 px-4">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default AppLayout;
