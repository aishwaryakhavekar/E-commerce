import axios from 'axios';

const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
console.log("Backend URL in fetchProduct.js:", backendURL);
const token = localStorage.getItem('token') || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Mjk0ZGI2ODJlYWNiMzNlOWNjNjQ4ZiIsImlhdCI6MTc2NDg1MTg5MCwiZXhwIjoxNzY0ODU1NDkwfQ.8zlKXTl8P9M_aL7JR1GkEVlAXpFWxwsQbZwh1KcyZEE";


const getUserProfile = async () => {
    try{
        const response = await axios.get(`${backendURL}/api/user/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error fetching user profile:", error);
        throw error;    
    }
}

export{
    getUserProfile
}