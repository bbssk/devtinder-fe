
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import axios from "axios";
import UserCard from "./UserCard";
const Feed = () => {


    const feed = useSelector(store => store.feed)
    const dispatch = useDispatch()
    const getFeed = async () => {

        try {
            if (feed) return;
            const res = await axios.get(BASE_URL + "/feed", {
                withCredentials: true
            })
            dispatch(addFeed(res.data))
        } catch (error) {
            console.group(error)
        }

    }
    useEffect(() => {
        getFeed()
    }, [])
    //return  <div>Feed</div>
    if (!feed) return;
    if (feed.length <= 0) return <h1 className="text-center my-10">No new users found</h1>
    return (
        feed && (<div >
            <UserCard user={feed[0]} />
        </div>)

    );
};


export default Feed;