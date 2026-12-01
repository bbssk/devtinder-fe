import React from 'react'
import NavBar from './NavBar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Body = () => {
  return (
    <div>
        <NavBar></NavBar>
        {/*
          Outlet is a placeholder from react-router-dom.
          Body is a layout route: NavBar stays fixed on every page, while
          Outlet renders whichever child route matches the current URL
          (e.g. /login, /feed, /profile) as defined in the router config.
          Only this area changes on navigation; NavBar is not re-mounted.
        */}
        <Outlet></Outlet>
        {/* <Footer></Footer> */}
    </div>
  )
}

export default Body