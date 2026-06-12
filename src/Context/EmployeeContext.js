
import { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";
import { baseUrl } from "../Api/Api";

const EmployeeContext = createContext();

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployee must be used within an EmployeeProvider");
  }
  return context;
};

export const EmployeeProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [governmentAgencies, setGovernmentAgencies] = useState([]);
    const [employees, setEmployees] = useState([]);

  const fetchGovernmentAgencies = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${baseUrl}/index`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.data && response.data.data) {
        setGovernmentAgencies(response.data.data);
      } else {
        setGovernmentAgencies(response.data || []);
      }
    } catch (error) {
      console.error("Failed to load government agencies", error);
      throw error;
    }
  }, []);

  const addEmployee = useCallback(async (employeeData) => {
    setLoading(true);
    setErrors({});

    try {
      const token = localStorage.getItem("token");
      
      const jsonData = {
        name: employeeData.name,
        email: employeeData.email,
        password: employeeData.password,
        government_agencie_id: employeeData.government_agencie_id,
        phone: employeeData.phone,
        national_id: employeeData.national_id,
        permissions: employeeData.permissions
      };

      const response = await axios.post(
        `${baseUrl}/add_employee`, 
        jsonData, 
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Error adding employee:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      
      if (error.response?.status === 422) {
           const validationErrors = error.response.data.data || {};
        setErrors(validationErrors);
        throw validationErrors;
      } else if (error.response?.status === 401 || error.response?.message === "This action is unauthorized.") {
     
        throw new Error("Unauthorized access. Please login again.");
      }
       else {
        const errorMessage = error.response?.data?.message || error.message;
        throw new Error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  }, []);
 const fetchEmployees = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await axios.get(`${baseUrl}/getallEmployee`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.data && response.data.data) {
        setEmployees(response.data.data);
      } else {
        setEmployees(response.data || []);
      }
      
      return response.data;
    } catch (error) {
      console.error("Failed to load employees", error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const value = {
    loading,
    errors,
    governmentAgencies,
    fetchGovernmentAgencies,
    addEmployee,
    employees,
    fetchEmployees,
    clearErrors,
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};
