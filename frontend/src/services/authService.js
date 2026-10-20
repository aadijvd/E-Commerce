import api from "./api";

// register user
export const registerUser = (userData) => {
    return api.post("/users/register", userData);
}
// login user
export const loginUser = (credentials) => {
    return api.post("/users/login", credentials);
}