import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../footer/footer';
import {Outlet} from "react-router-dom";
const Layout = () => {
  return (
    <>
    <Navbar/>
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout