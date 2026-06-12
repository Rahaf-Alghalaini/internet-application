// في CitizenContext.js - تصحيح دالة fetchVersionDetails لاستخدام POST
import { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import { baseUrl } from '../Api/Api';

const CitizenContext = createContext();

export const useCitizen = () => {
  const context = useContext(CitizenContext);
  if (!context) {
    throw new Error('useCitizen must be used within a CitizenProvider');
  }
  return context;
};

export const CitizenProvider = ({ children }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [versions, setVersions] = useState([]);
  const [versionsLoading, setVersionsLoading] = useState(false);
  const [versionsError, setVersionsError] = useState(null);
  const [versionDetails, setVersionDetails] = useState(null);
  const [versionDetailsLoading, setVersionDetailsLoading] = useState(false);
  const [versionDetailsError, setVersionDetailsError] = useState(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem("token");
    try {
      const response = await axios.get(`${baseUrl}/getallComplaint`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.data && response.data.data) {
        setComplaints(response.data.data);
      } else {
        setComplaints(response.data || []);
      }
      
      return response.data;
    } catch (error) {
      console.error("Failed to load complaints", error);
      setError("فشل في تحميل الشكاوى");
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchComplaintVersions = useCallback(async (complaintId) => {
    setVersionsLoading(true);
    setVersionsError(null);
    const token = localStorage.getItem("token");
    
    try {
      const formData = new FormData();
      formData.append('complaint_id', complaintId);
      
      const response = await axios.post(
        `${baseUrl}/getAllVersions/${complaintId}`,
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      
      console.log("Versions API Response:", response.data);
      
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        const versionsData = response.data.data.map(version => {
          return {
            id: version.id || Math.random().toString(36).substr(2, 9),
            action_type: version.action_type || 'update',
            created_at: version.created_at,
            user_id: version.user_id,
            version: version.version || 1,
            title: version.preview?.title || 'بدون عنوان',
            description: version.preview?.description_preview || 'لا يوجد وصف',
            status: version.preview?.status,
            preview: version.preview
          };
        });
        
        setVersions(versionsData);
        return versionsData;
      } else {
        setVersions([]);
        return [];
      }
    } catch (error) {
      console.error("Failed to load complaint versions", error);
      
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
        
        if (error.response.status === 401) {
          setVersionsError("غير مصرح. يرجى تسجيل الدخول مرة أخرى");
        } else if (error.response.status === 404) {
          setVersionsError("لم يتم العثور على نسخ");
        } else {
          setVersionsError("فشل في تحميل نسخ الشكوى");
        }
      } else if (error.request) {
        setVersionsError("تعذر الاتصال بالخادم");
      } else {
        setVersionsError("حدث خطأ غير متوقع");
      }
      
      setVersions([]);
      throw error;
    } finally {
      setVersionsLoading(false);
    }
  }, []);

  // في CitizenContext.js - تصحيح دالة fetchVersionDetails بناءً على الهيكل الجديد
const fetchVersionDetails = useCallback(async (complaintId, versionNumber) => {
  setVersionDetailsLoading(true);
  setVersionDetailsError(null);
  setVersionDetails(null);
  const token = localStorage.getItem("token");
  
  try {
    // POST request بدون body - فقط الـ URL
    const response = await axios.post(
      `${baseUrl}/getVersionDetails/${complaintId}/${versionNumber}`,
      {}, // body فارغ
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        }
      }
    );
    
    console.log("Version Details API Response:", response.data);
    
    if (response.data && response.data.data) {
      // الهيكل الجديد: {message: "...", data: {...}}
      const detailsData = {
        ...response.data.data, // نسخ بيانات المستوى الأول
        complaint_details: response.data.data.data || {} // تفاصيل الشكوى داخل data.data
      };
      
      setVersionDetails(detailsData);
      return detailsData;
    }
    
    setVersionDetails(null);
    return null;
  } catch (error) {
    console.error("Failed to load version details", error);
    
    if (error.response) {
      console.error("Error status:", error.response.status);
      console.error("Error data:", error.response.data);
      
      if (error.response.status === 401) {
        setVersionDetailsError("غير مصرح. يرجى تسجيل الدخول مرة أخرى");
      } else if (error.response.status === 404) {
        setVersionDetailsError("لم يتم العثور على تفاصيل النسخة");
      } else {
        setVersionDetailsError("فشل في تحميل تفاصيل النسخة");
      }
    } else if (error.request) {
      setVersionDetailsError("تعذر الاتصال بالخادم");
    } else {
      setVersionDetailsError("حدث خطأ غير متوقع");
    }
    
    setVersionDetails(null);
    throw error;
  } finally {
    setVersionDetailsLoading(false);
  }
}, []);

  const clearVersions = useCallback(() => {
    setVersions([]);
    setVersionsError(null);
  }, []);

 
  const clearVersionDetails = useCallback(() => {
    setVersionDetails(null);
    setVersionDetailsError(null);
  }, []);

  const value = {
    complaints,
    loading,
    error,
    fetchComplaints,
    setComplaints,
    versions,
    versionsLoading,
    versionsError,
    fetchComplaintVersions,
    clearVersions,
    versionDetails,
    versionDetailsLoading,
    versionDetailsError,
    fetchVersionDetails,
    clearVersionDetails
  };

  return (
    <CitizenContext.Provider value={value}>
      {children}
    </CitizenContext.Provider>
  );
};