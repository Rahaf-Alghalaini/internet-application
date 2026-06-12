// DashboardContext.js
import { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import { baseUrl } from '../Api/Api';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [dashboardStats, setDashboardStats] = useState({
    total_operations: 0,
    success_operations: 0,
    error_operations: 0,
    average_duration: 0
  });
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState(null);
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');

  const fetchDashboardStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    const token = localStorage.getItem("token");
    
    try {
      const response = await axios.get(`${baseUrl}/indexInformation`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      console.log("Dashboard Stats Response:", response.data);
      
      if (response.data && response.data.data) {
        setDashboardStats(response.data.data);
        return response.data.data;
      } else {
        // القيم الافتراضية في حالة عدم وجود بيانات
        const defaultStats = {
          total_operations: 0,
          success_operations: 0,
          error_operations: 0,
          average_duration: 0
        };
        setDashboardStats(defaultStats);
        return defaultStats;
      }
    } catch (error) {
      console.error("Failed to load dashboard stats", error);
      
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
        
        if (error.response.status === 401) {
          setStatsError("غير مصرح. يرجى تسجيل الدخول مرة أخرى");
        } else {
          setStatsError("فشل في تحميل إحصائيات لوحة التحكم");
        }
      } else if (error.request) {
        setStatsError("تعذر الاتصال بالخادم");
      } else {
        setStatsError("حدث خطأ غير متوقع");
      }
      
      // القيم الافتراضية في حالة الخطأ
      const defaultStats = {
        total_operations: 0,
        success_operations: 0,
        error_operations: 0,
        average_duration: 0
      };
      setDashboardStats(defaultStats);
      return defaultStats;
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const setActiveMenu = useCallback((menuItem) => {
    setActiveMenuItem(menuItem);
  }, []);

  const value = {
    dashboardStats,
    statsLoading,
    statsError,
    fetchDashboardStats,
    activeMenuItem,
    setActiveMenu
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};