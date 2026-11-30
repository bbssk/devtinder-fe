import React, { useState } from 'react'

const Login = () => {
  // useState is a React hook that gives this component its own memory.
  // It returns [currentValue, setterFunction]. Calling the setter updates the
  // value AND re-renders the component so the UI shows the new value.
  // The argument is the initial value; here it is empty (undefined).

  // Holds what the user has typed in the email field.
  // Update it with setEmailId(...), typically from the input's onChange handler.
  const [emailId, setEmailId] = useState('')

  // Holds what the user has typed in the password field.
  // Update it with setPassword(...), typically from the input's onChange handler.
  const [password, setPassword] = useState('')
  return (
    <div className='flex justify-center my-10'>
      <div className="card card-dash bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center">Login</h2>
          <div>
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
          <div className="card-actions justify-center">
            <button className="btn btn-primary">Login</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login