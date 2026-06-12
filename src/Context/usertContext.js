// Context/usertContext.js
import { createContext, useState, useContext } from "react";
import axios from "axios";
import {baseUrl} from '../Api/Api';
import { useNavigate } from "react-router-dom";

export const User = createContext({});

export default function UserProvider({ children }) {
    const [auth, setAuth] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const login = async (email, password) => {
        setLoading(true);
        setError('');

        try {
            let res = await axios.post(`${baseUrl}/login`, {
                email: email,
                password: password,
            }, {
                headers: {
                    Accept: "application/json",
                },
            });
            
            const token = res.data.data.token;
            const userDetails = res.data.data.user;
            
       
            localStorage.setItem("token", token);
            
           
            setAuth({ token, userDetails });
            
            
            navigate("/dashboard");
            
            return { success: true, data: res.data };
            
        } catch (err) {
            let errorMessage = 'Wrong Email or Password';
            let blocked = false;
            let countdown = 0;

            if (err.response && err.response.data) {
                const errorData = err.response.data;
                
                
                if (errorData.message && errorData.message.includes("exceeded the allowed number of login attempts")) {
                    blocked = true;
                    countdown = errorData.retry_after || 30;
                    errorMessage = errorData.message;
                    
                    if (errorData.advice) {
                        errorMessage += ' ' + errorData.advice;
                    }
                } else if (errorData.message) {
               
                    errorMessage = errorData.message;
                }
            }
            
            setError(errorMessage);
            console.log("Login error:", err.response?.data);
            
            return { 
                success: false, 
                error: errorMessage, 
                blocked, 
                countdown,
                response: err.response?.data
            };
        } finally {
            setLoading(false);
        }
    };

 const logout = async () => {
        const token = localStorage.getItem("token");
        
        try {
            await axios.post(
                `${baseUrl}/logout`,
                {},
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
                }
            );
        } catch (err) {
            console.error("Error during logout:", err);
        } finally {
       
            localStorage.removeItem("token");
            setAuth({});
            navigate("/login");
        }
    };

  

    const value = {
        auth,
        setAuth,
        login,
        logout,
        loading,
        error,
        setError
    };

    return (
        <User.Provider value={value}>
            {children}
        </User.Provider>
    );
}