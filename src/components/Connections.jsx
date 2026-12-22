import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from '../utils/connectionSlice'
import { Link } from 'react-router-dom'

const Connections = () => {

    const connections= useSelector((store)=>store.connections)
    const dispatch =useDispatch()

    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/connections", {
                withCredentials: true
            })
            dispatch(addConnections(res.data.data))
            
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchConnections()
    }, [])

    if(!connections) return;
    if(connections.length==0) return <h1 className='text-center my-10'>No connections found</h1>
    return (
        <div className='flex flex-col items-center my-10'>
            <h1 className='text-2xl font-bold mb-4'>Connections</h1>

            {/* Simple list: round photo on the left, details on the right */}
            <div className='w-full max-w-md flex flex-col gap-3'>
                {/* ( ) after => returns the JSX; key must be unique per item */}
                {connections.map((connection) => (
                    <div
                        key={connection._id}
                        className='flex items-center gap-4 p-4 rounded-box bg-base-300'
                    >
                        <div className='avatar'>
                            <div className='w-14 rounded-full'>
                                <img src={connection.photoUrl} alt={connection.firstName} />
                            </div>
                        </div>
                        <div>
                            <h2 className='font-bold'>{connection.firstName} {connection.lastName}</h2>
                            {/* age/gender are optional in the schema, only show when both exist */}
                            {connection.age && connection.gender && (
                                <p className='text-sm opacity-70'>{connection.age + ', ' + connection.gender}</p>
                            )}                        </div>
                        {/* ml-auto pushes the button to the right end of the row */}
                        <Link to={"/chat/"+_id}>
                        <button className='btn btn-primary btn-sm ml-auto'>Chat</button>
                        </Link>
                        </div>
                ))}
            </div>
        </div>
    )
}

export default Connections