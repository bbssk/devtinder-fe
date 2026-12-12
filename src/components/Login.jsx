import React, { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from "../utils/constants";

const Login = () => {
  // useState is a React hook that gives this component its own memory.
  // It returns [currentValue, setterFunction]. Calling the setter updates the
  // value AND re-renders the component so the UI shows the new value.
  // The argument is the initial value; here it is empty (undefined).

  // Hold what the user has typed in the first name and last name fields.
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [isLoginForm, setIsLoginForm]= useState(true)

  // Holds what the user has typed in the email field.
  // Update it with setEmailId(...), typically from the input's onChange handler.
  const [emailId, setEmailId] = useState('')

  // Holds what the user has typed in the password field.
  // Update it with setPassword(...), typically from the input's onChange handler.
  const [password, setPassword] = useState('')

  //state message for error
  const [error, setError]=useState("")

  const dispatch = useDispatch()
  const navigate= useNavigate()

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL+ "/login",
        { emailId, password },
        // withCredentials: lets the browser accept the auth cookie (JWT) sent by
        // the backend and attach it to future requests. Without it, cross-origin
        // requests (5173 -> 3000) ignore cookies and the user stays logged out.
        // Needs the backend CORS config to have `credentials: true`.
        { withCredentials: true }
      )
      // Save the logged-in user in the Redux store (after the response arrives)
      dispatch(addUser(res.data))
      return navigate("/")
    } catch (error) {
      setError(error?.response?.data || "something went wrong")
      console.log(error)
    }

  }

  const handleSignUp = async () => {
    try {
      // create the user; the backend only returns a text message (no cookie, no user)
      const resp=await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      )
      // then log in with the same credentials so the user lands on the feed
      dispatch(addUser(resp.data.data));
      return navigate("/profile")
    } catch (error) {
      setError(error?.response?.data || "something went wrong")
      console.log(error)
    }
  }
  return (
    <div className='flex justify-center my-10'>
      <div className="card card-dash bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center">{isLoginForm ?"LogIn": "SignUp"}</h2>
          <div>
            {/* first name and last name are only shown on the sign up form */}
            {!isLoginForm && (
              <>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">first name</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="enter first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">last name</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="enter last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </fieldset>
              </>
            )}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">email</legend>
              {/* Controlled input: shows emailId and updates it on every keystroke */}
              <input
                type="text"
                className="input"
                placeholder="enter email"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
              />

            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">password</legend>
              {/* Controlled input: type="password" masks the characters */}
              <input
                type="password"
                className="input"
                placeholder="enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </fieldset>
          </div>
          <p className='text-red-500'>{error}</p>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={isLoginForm ? handleLogin : handleSignUp} >{isLoginForm ? "Login" : "Sign Up"}</button>
          </div>
          {/* click to switch between the login and sign up forms */}
          <p
            className='text-center cursor-pointer'
            onClick={() => {
              setIsLoginForm(!isLoginForm)
              setError("")
            }}
          >
            {isLoginForm ? "New user? Sign Up here" : "Existing user? Login here"}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login