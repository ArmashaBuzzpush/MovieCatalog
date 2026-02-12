import axios from "axios";

const instance = axios.create({
    baseURL: "https://react-movies-e48f8-default-rtdb.asia-southeast1.firebasedatabase.app/"
});

export default instance;