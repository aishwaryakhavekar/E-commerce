import axios from 'axios';


const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
console.log("Backend URL in fetchProduct.js:", backendURL);
const token = localStorage.getItem('token') || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Mjk0ZGI2ODJlYWNiMzNlOWNjNjQ4ZiIsImlhdCI6MTc2NDg1MTg5MCwiZXhwIjoxNzY0ODU1NDkwfQ.8zlKXTl8P9M_aL7JR1GkEVlAXpFWxwsQbZwh1KcyZEE";
console.log("Token in cartApi.js:", token);


const userLogin = async (email, pass) => {
    try{
        const response = await axios.post(`${backendURL}/api/auth/login`, {
            email,
            pass
        });
        return response;
    }
    catch(error){
        console.error("Error during user login:", error);
        throw error;
    }
}


const userRegister = async (userName, email, password) => {
    try {
        const response = await axios.post(`${backendURL}/api/auth/register`, {
            userName,
            email,
            pass: password
        });
        return response;
    }
    catch(error){
        console.error("Error during user registration:", error);
        throw error;
    }
}


export {
    userLogin,
    userRegister
}