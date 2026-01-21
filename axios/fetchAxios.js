import axios from "axios";

const fetchAxios = axios.create({
    baseURL : "https://69297f739d311cddf34a2665.mockapi.io/",
    headers : {
        "Content-Type" : "application/json"
    }
})

export default fetchAxios