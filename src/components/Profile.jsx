import React from 'react'
import { useSelector } from 'react-redux'
import EditProfile from './EditProfile'

export const Profile = () => {
  // logged-in user from the Redux store (Body fetches it via /profile/view)
  const user = useSelector((store) => store.user)

  // wait until the user is loaded, so EditProfile can pre-fill its fields
  // (useState only reads its initial value once)
  return user && <EditProfile user={user} />
}
