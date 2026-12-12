import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addRequests, removeRequest } from '../utils/requestSlice';
import axios from 'axios';

const Requests = () => {

    const dispatch = useDispatch();
    const requests = useSelector((store) => store.requests)

    const reviewRequest = async (status, _id) => {
        try {
            const resp = await axios.post(BASE_URL + "/request/review/" + status + "/" + _id, {},{
                withCredentials: true
            })
            dispatch(removeRequest(_id))
        } catch (error) {

        }
    }

    const fetchRequests = async () => {
        try {
            const resp = await axios.get(BASE_URL + "/user/requests/received", {
                withCredentials: true
            })
            dispatch(addRequests(resp.data.data))
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        fetchRequests();
    }, [])

    // requests is null until the API responds
    if (!requests) return;
    if (requests.length == 0) return <h1 className='text-center my-10'>No requests found</h1>
    return (
        <div className='flex flex-col items-center my-10'>
            <h1 className='text-2xl font-bold mb-4'>Requests</h1>

            {/* Same list style as Connections: round photo on the left, details on the right */}
            <div className='w-full max-w-md flex flex-col gap-3'>
                {requests.map((request) => {
                    // each row is a connection request; the person who sent it is in fromUserId
                    const { firstName, lastName, photoUrl, age, gender } = request.fromUserId
                    return (
                        <div
                            key={request._id}
                            className='flex items-center gap-4 p-4 rounded-box bg-base-300'
                        >
                            <div className='avatar'>
                                <div className='w-14 rounded-full'>
                                    <img src={photoUrl} alt={firstName} />
                                </div>
                            </div>
                            {/* flex-1 lets the text take the free space, pushing the buttons to the right */}
                            <div className='flex-1'>
                                <h2 className='font-bold'>{firstName} {lastName}</h2>
                                {/* age/gender are optional in the schema, only show when both exist */}
                                {age && gender && (
                                    <p className='text-sm opacity-70'>{age + ', ' + gender}</p>
                                )}
                            </div>
                            {/* DaisyUI buttons (not wired to the backend yet) */}
                            <div className='flex gap-2'>
                                <button className='btn btn-primary btn-sm' onClick={()=>reviewRequest("accepted", request._id)}>Accept</button>
                                <button className='btn btn-secondary btn-sm' onClick={()=>reviewRequest("rejected", request._id)}>Reject</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Requests
