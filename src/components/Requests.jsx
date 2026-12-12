import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addRequests } from '../utils/requestSlice';
import axios from 'axios';

const Requests = () => {

    const dispatch = useDispatch();

    const fetchRequests= async()=>{
        try {
            const resp= await axios.get(BASE_URL+"/user/requests/received",{
                withCredentials: true
            })
            dispatch(addRequests(resp.data.data))
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(()=>{
        fetchRequests();
    }, [])
  return (
    <div>Requests</div>
  )
}

export default Requests