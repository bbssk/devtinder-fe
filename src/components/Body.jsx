import React from 'react'
import NavBar from './NavBar'
import { useNavigate, Outlet } from 'react-router-dom'
import Footer from './Footer'
import { BASE_URL } from "../utils/constants"
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from "../utils/userSlice";
import { useEffect } from "react";
import axios from "axios";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // read the logged-in user from the Redux store (null if not logged in yet)
  const userData = useSelector((store) => store.user)
  const fetchUser = async () => {
    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true
      });
      // store the logged-in user in Redux
      dispatch(addUser(res.data))

    } catch (error) {
      if (error.status == 401) {
        navigate("/login")
      }
      console.error(error);

    }

  };
  useEffect(() => {
    if (!userData)
      fetchUser();
  }, []);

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