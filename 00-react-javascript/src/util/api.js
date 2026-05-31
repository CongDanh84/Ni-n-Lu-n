import axios from "./axios.customize";


const createUserApi = ({fullname, email, username, password, role}) => {
    const URL_API = '/v1/api/register';
    const data = {
        fullname, email, username, password, role
    }
    return axios.post(URL_API,data);
}

const handleLogin = ({identifier, password}) => {
    const URL_API = '/v1/api/login';
    const data = {
        identifier, password
    }
    return axios.post(URL_API,data);
}

const checkStatus = (token) => {
    const URL_API = 'v1/api/auth/status';
    return axios.get(URL_API, {
        headers : { Authorization: `Bearer ${token}`}
    })
}

export {
    createUserApi, handleLogin, checkStatus
}