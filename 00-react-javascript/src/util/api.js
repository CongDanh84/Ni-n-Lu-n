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

const handleUserStatus = (status) => {
    const URL_API = `/v1/api/admin/users?status=${status}`
    return axios.get(URL_API);
}

const handleUserAll = () => {
    const URL_API = `/v1/api/admin/users?status=all`
    return axios.get(URL_API)
}

const handleApproveUser = (id) => {
    const URL_API =`/v1/api/admin/users/${id}/approve`
    return axios.patch(URL_API)
}

const handleRejectUser = (id) => {
    const URL_API= `/v1/api/admin/users/${id}/reject`
    return axios.patch(URL_API)
}

export {
    createUserApi, handleLogin, checkStatus, handleUserStatus, handleUserAll, handleApproveUser, handleRejectUser
}