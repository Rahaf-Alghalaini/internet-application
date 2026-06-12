import React, { useEffect, useState } from "react";
import { useEmployee } from "../Context/EmployeeContext"; 

export default function EmployeeList() {
  const { fetchEmployees, loading, employees } = useEmployee();
  const [localEmployees, setLocalEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

useEffect(() => {
    
    setLocalEmployees(employees);
  }, [employees]);

  useEffect(() => {
    loadEmployees();
  }, []);


  const loadEmployees = async () => {
    try {
      await fetchEmployees();
    } catch (error) {
      console.error("Error loading employees:", error);
    }
  };

  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="complaints-container">
      {/* Header */}
      <div className="header">
        <h1 className="page-title">Employee List</h1>
        
    
      </div>

      {/* Employees Table */}
      <div className="table-container">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
               Name
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
               Email
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
               Phone
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
              NationalId
              </th>

          
            </tr>
          </thead>
          <tbody>
            {localEmployees.length > 0 ? (
              localEmployees.map((employee, index) => (
                <tr 
                  key={employee.id || index}
                  className="hover:bg-gray-50 transition duration-150 border-b border-gray-200"
                >
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                        style={{
                          background: 'linear-gradient(135deg, #b7dfadff 0%, #4f714bff 100%)'
                        }}
                      >
                        <span className="text-white font-semibold text-sm">
                          {employee.name?.charAt(0) || "?"}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-800 font-semibold block">
                          {employee.name || "غير محدد"}
                        </span>
                       
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center text-gray-700 font-medium">
                    {employee.email || "غير محدد"}
                  </td>
                  <td className="py-4 px-6 text-center text-gray-700 font-medium dir-ltr">
                    {employee.phone || "غير محدد"}
                  </td>
                  <td className="py-2 px-6 text-center text-gray-700 font-medium dir-ltr">
                    {employee.national_id || "غير محدد"}
                  </td>
                
               
                  
                </tr>
              ))
            ) : (
              <tr>
              
              </tr>
            )}
          </tbody>
        </table>
      </div>

 
    </div>
  );
}