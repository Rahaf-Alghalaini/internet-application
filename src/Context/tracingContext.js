// context/TracingContext.js
import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';
import { baseUrl } from '../Api/Api';

export const TracingContext = createContext();

export const TracingProvider = ({ children }) => {
    const [tracingData, setTracingData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [traceDetails, setTraceDetails] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [detailsError, setDetailsError] = useState(null);

    
 
    const [errorDetails, setErrorDetails] = useState(null);
    const [errorDetailsLoading, setErrorDetailsLoading] = useState(false);
    const [errorDetailsError, setErrorDetailsError] = useState(null);

    // جلب بيانات التتبع
    const fetchTracingData = useCallback(async () => {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get(`${baseUrl}/getAllTracing`, {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            
            if (response.data && response.data.data) {
                const formattedData = response.data.data.map(item => ({
                    ...item,
                    timestamp: new Date(item.created_at).getTime(),
                }));
                
                const sortedData = formattedData.sort((a, b) => b.timestamp - a.timestamp);
                setTracingData(sortedData);
            }
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'فشل في جلب بيانات التتبع';
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

 
    const fetchTraceDetails = useCallback(async (traceId) => {
        setDetailsLoading(true);
        setDetailsError(null);
        setTraceDetails(null);
        
        const token = localStorage.getItem("token");
        try {
            const response = await axios.post(
                `${baseUrl}/getDetailTacing/${traceId}`,
                {},
                {
                    headers: {
                        Accept: "application/json",
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            
            if (response.data && response.data.data) {
                setTraceDetails(response.data.data);
            }
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'فشل في جلب تفاصيل التتبع';
            setDetailsError(errorMessage);
            throw err;
        } finally {
            setDetailsLoading(false);
        }
    }, []);

    // مسح تفاصيل التتبع
    const clearTraceDetails = useCallback(() => {
        setTraceDetails(null);
        setDetailsError(null);
    }, []);

  const fetchErrorDetails = useCallback(async (traceId) => {
        setErrorDetailsLoading(true);
        setErrorDetailsError(null);
        setErrorDetails(null);
        
        const token = localStorage.getItem("token");
        try {
            const response = await axios.post(
                `${baseUrl}/getDetailTacingError/${traceId}`,
                {},
                {
                    headers: {
                        Accept: "application/json",
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            
            if (response.data && response.data.data) {
                setErrorDetails(response.data.data);
            }
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'فشل في جلب تفاصيل الخطأ';
            setErrorDetailsError(errorMessage);
            throw err;
        } finally {
            setErrorDetailsLoading(false);
        }
    }, []);

  
    // مسح تفاصيل الأخطاء
    const clearErrorDetails = useCallback(() => {
        setErrorDetails(null);
        setErrorDetailsError(null);
    }, []);

    return (
        <TracingContext.Provider value={{
            tracingData,
            loading,
            error,
            
            traceDetails,
            detailsLoading,
            detailsError,
            
            errorDetails,
            errorDetailsLoading,
            errorDetailsError,
            
            fetchTracingData,
            fetchTraceDetails,
            fetchErrorDetails,
            clearTraceDetails,
            clearErrorDetails
        }}>
            {children}
        </TracingContext.Provider>
    );
};