import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';
import { baseUrl } from '../Api/Api';

export const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState(null);

    // إنشاء تقرير جديد وجلبه
    const generateReport = useCallback(async () => {
        setGenerating(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${baseUrl}/reports/generate`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                }
            });
            
            console.log('Generate Report Response:', response.data);
            
            if (response.data.success && response.data.download_url) {
                return {
                    success: true,
                    download_url: response.data.download_url
                };
            } else {
                throw new Error('فشل في إنشاء التقرير');
            }
        } catch (err) {
            console.error('Error generating report:', err);
            setError(err.response?.data?.message || 'حدث خطأ في إنشاء التقرير');
            return { 
                success: false, 
                error: err.response?.data?.message || err.message 
            };
        } finally {
            setGenerating(false);
        }
    }, []);

    return (
        <ReportContext.Provider value={{
            generating,
            error,
            generateReport
        }}>
            {children}
        </ReportContext.Provider>
    );
};