import { useSelector } from "react-redux";

export const useCheckStatus = (id) => {
    const[isFriend,setIsFriend] = useState(false);
    const[isFollowing,setIsFollowing] = useState(false);
    const[isBlocked,setIsBlocked] = useState(false);
    const[isRequested,setIsRequested] = useState(false);
    const[isRequest,setIsRequest] = useState(false);
    const {
        friends,
        followers,
        following,
        requests,
        requested,
        blocked
    } = useSelector((state) => state.authorData);

}