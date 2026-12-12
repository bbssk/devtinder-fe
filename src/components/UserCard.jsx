import React from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { removeUserFromFeed } from '../utils/feedSlice'

// Shows one user from the feed. Receives the user object as a prop,
// e.g. <UserCard user={feed[0]} />
// Fields come from the backend's USER_SAFE_DATA: firstName lastName photoUrl age gender
const UserCard = ({ user }) => {
  // guard: render nothing until a user is passed in
  if (!user) return null

  const { _id, firstName, lastName, photoUrl, age, gender } = user

  const dispatch = useDispatch()
  const hanldeSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(BASE_URL + "/request/send/" + status + "/" + userId, {}, {
        withCredentials: true
      })
      dispatch(removeUserFromFeed(userId))
    } catch (error) {

    }
  }

  return (
    // DaisyUI "card" component: https://daisyui.com/components/card/
    <div className="card bg-base-300 w-96 shadow-sm">
      <figure>
        <img src={photoUrl} alt={`${firstName} ${lastName}`} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName + " " + lastName}</h2>
        {/* only show age and gender if the user has them */}
        {age && gender && <p>{age + ", " + gender}</p>}
        <div className="card-actions justify-center my-4">
          <button className="btn btn-primary" onClick={() => hanldeSendRequest("ignored", _id)}>Ignore</button>
          <button className="btn btn-secondary" onClick={() => hanldeSendRequest("interested", _id)}>Interested</button>
        </div>
      </div>
    </div>
  )
}

export default UserCard
