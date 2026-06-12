import { Route, Routes } from "react-router-dom";
import Login from "./Auth/Login";
import Dashboard from "./Dashboard/dashboard";
import AddEmployee from "./Dashboard/AddEmployee";
import UserProvider from "./Context/usertContext";
import EmployeeList from "./Dashboard/EmployeeList";
import { EmployeeProvider } from "./Context/EmployeeContext";
import RequireAuth from "./Auth/RequireAuth";
import ComplaintsPage from "./Dashboard/complaints";
import { CitizenProvider } from "./Context/CitizenContext";
import ComplaintsVersionsPage from "./Dashboard/ComplaintVersion";
import VersionDetailsPage from "./Dashboard/VersionDetailsPage";
import { DashboardProvider } from "./Context/DashboardContext";
import { TracingProvider } from "./Context/tracingContext";
import TracingPage from "./Dashboard/tracingPage";
import TraceDetailsPage from "./Dashboard/TraceDetailsPage";
import TraceErrorDetailsPage from "./Dashboard/TraceErrorDetailsPage";
import ReportsPage from "./Dashboard/reportPage";
import { ReportProvider } from "./Context/reportsContext";
import TracingDetailsPage from "./Dashboard/TraceDetailsPage";
import UserDetailsPage from "./Dashboard/UserDetailsPage";


export default function App() {
    return (

   
<UserProvider>
      <EmployeeProvider>
            <CitizenProvider>
                <DashboardProvider>
                       <TracingProvider>
                        <ReportProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                     <Route element={<RequireAuth/>}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/AddEmployee" element={<AddEmployee />} />
                    <Route path="/employee" element={<EmployeeList />} />

                     <Route path="/complaints" element={<ComplaintsPage />} />
                      <Route path="/complaints/:complaintId/versions" element={<ComplaintsVersionsPage />} />
                      <Route path="/complaints/:complaintId/versions/:versionNumber" element={<VersionDetailsPage/>} />
                          <Route path="/tracing" element={<TracingPage />} />
                                 <Route path="/tracing/details/:traceId" element={<TraceDetailsPage />} />

                               <Route path="/tracing/error-details/:traceId" element={<TraceErrorDetailsPage />} />
                               <Route path="/users/details/:userId" element={<UserDetailsPage />} />
                              

                         <Route path="/reports" element={<ReportsPage />} />
                    </Route>
                </Routes>
                </ReportProvider>
                </TracingProvider>
                </DashboardProvider>
                </CitizenProvider>
                </EmployeeProvider>
            </UserProvider> 
              
    );
    
}