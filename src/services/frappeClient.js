// frontend/services/frappeClient.js
import axios from 'axios';
import Cookies from 'js-cookie';


const frappeClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FRAPPE_BASE_URL || 'http://fikak.localhost:8000', // Frappe base URL
  withCredentials: true,  // Send cookies to maintain Frappe session
});

// Add a request interceptor
frappeClient.interceptors.request.use(
  (config) => {
    console.log(config.url)
    // Check if the request URL does not contain 'api.method.login'
    // if (config.url != "/api/method/fikak_app.api.custom_login") {
    //   const token = Cookies.get('token');
    //   config.headers['Authorization'] = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    // Handle the error
    return Promise.reject(error);
  }
);

export default frappeClient;
