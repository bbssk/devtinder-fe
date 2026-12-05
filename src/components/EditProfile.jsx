import React, { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { BASE_URL } from '../utils/constants'
import { addUser } from '../utils/userSlice'
import UserCard from './UserCard'

// Form to edit the logged-in user's profile.
// Receives the current user (from the Redux store) as a prop and pre-fills the fields.
const EditProfile = ({ user }) => {
  const dispatch = useDispatch()

  // one state value per editable field, starting with the user's current data
  const [firstName, setFirstName] = useState(user.firstName || '')
  const [lastName, setLastName] = useState(user.lastName || '')
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl || '')
  const [age, setAge] = useState(user.age || '')
  const [gender, setGender] = useState(user.gender || '')
  const [about, setAbout] = useState(user.about || '')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const saveProfile = async () => {
    setError('')
    setSaved(false)
    try {
      // backend only accepts: firstName, lastName, photoUrl, about, gender, age, skills
      const changes = { firstName, lastName, photoUrl, about, gender, age: Number(age) }
      await axios.patch(BASE_URL + '/profile/edit', changes, {
        withCredentials: true,
      })
      // the API only returns a message, so update the store with the new values ourselves
      dispatch(addUser({ ...user, ...changes }))
      setSaved(true)
    } catch (err) {
      setError(err.response?.data || err.message)
    }
  }

  return (
    // form and live preview side by side (wraps on small screens)
    <div className="flex justify-center my-10 gap-10 flex-wrap">
      <div className="card card-dash bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center">Edit Profile</h2>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">First name</legend>
            <input type="text" className="input" value={firstName}
              onChange={(e) => setFirstName(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Last name</legend>
            <input type="text" className="input" value={lastName}
              onChange={(e) => setLastName(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Photo URL</legend>
            <input type="text" className="input" value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Age</legend>
            <input type="number" className="input" value={age}
              onChange={(e) => setAge(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Gender</legend>
            <input type="text" className="input" value={gender}
              onChange={(e) => setGender(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">About</legend>
            <textarea className="textarea" value={about}
              onChange={(e) => setAbout(e.target.value)} />
          </fieldset>

          {error && <p className="text-error">{error}</p>}
          {saved && <p className="text-success">Profile saved</p>}

          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={saveProfile}>
              Save Profile
            </button>
          </div>
        </div>
      </div>

      {/* Live preview: the same UserCard used in the feed, fed with the values
          currently typed in the form (state), so it updates on every keystroke.
          Nothing is saved until "Save Profile" is clicked. */}
      <UserCard user={{ firstName, lastName, photoUrl, age, gender, about }} />
    </div>
  )
}

export default EditProfile
