//api to fetch the product details from the server
import axios from 'axios';


const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
console.log("Backend URL in fetchProduct.js:", backendURL);
const token = localStorage.getItem('token') || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Mjk0ZGI2ODJlYWNiMzNlOWNjNjQ4ZiIsImlhdCI6MTc2NDg1MTg5MCwiZXhwIjoxNzY0ODU1NDkwfQ.8zlKXTl8P9M_aL7JR1GkEVlAXpFWxwsQbZwh1KcyZEE";


const fetchProducts = async () => {
    try {
        const response = await axios.get(`${backendURL}/api/product/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch (error){
        console.error("Error fetching products:", error);
        throw error;
    }
}


const fetchProductById = async (productId) => {
    try{
        const response = await axios.get(`${backendURL}/api/product/detail?id=${productId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error fetching product by ID:", error);
        throw error;
    }
}


const addToCart = async (productId, quantity) => {
    try{
        const response = await axios.post(`${backendURL}/api/cart/add`, {
            productId,
            quantity
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error adding product to cart:", error);
        throw error;
    }
}

const getCartItems = async () => {
    try{
        const response = await axios.get(`${backendURL}/api/cart/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error fetching cart items:", error);
        throw error;
    }
}


const removeFromCart = async () => {
    try{
        const response = await axios.post(`${backendURL}/api/cart/remove`, {
            productId
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error removing product from cart:", error);
        throw error;
    }
}

export {
    fetchProducts,
    fetchProductById,
    addToCart,
    getCartItems,
    removeFromCart
}