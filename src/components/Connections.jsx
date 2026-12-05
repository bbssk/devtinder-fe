import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from '../utils/connectionSlice'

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
    if(connections.length==0) return <h1>NO connectiosns found</h1>
    return (
        <div className='flex justify-center my-10'>

        <h1>Connections</h1>
        {connections.map((connection)=>{
            <div>{connection.firstName}</div>
        })}

        </div>
    )
}

export default Connections