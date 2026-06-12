import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faFile, faGauge ,faPlus, faUser} from '@fortawesome/free-solid-svg-icons';
import { useContext } from "react";
import { User } from "../Context/usertContext";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons/faSignOutAlt";
export default function Sidebar() {
    const { logout, auth } = useContext(User);

  const handleLogout = () => {
    if (window.confirm("هل أنت متأكد من تسجيل الخروج؟")) {
      logout();
    }
  };
  return (
    <div className="sidebar">
      <div className="logo" style={{ background: "white",
    color: "#79a76bff",
    borderRadius: "12px",    
    padding: "18px",         
    fontWeight: "bold",    
    fontSize: "15px",       
    textAlign: "center",      
    marginBottom: "20px"     
  }}>ADMIN PANEL</div>
     
      
       
      <nav className="nav-links">
        <NavLink to="/dashboard" className="item-link">
          <FontAwesomeIcon icon={faGauge} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">Dashboard</span>
        </NavLink>
             <NavLink to="/AddEmployee" className="item-link">
          <FontAwesomeIcon icon={faPlus} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">AddEmployee</span>
           
        </NavLink>
                   <NavLink to="/employee" className="item-link">
          <FontAwesomeIcon icon={faUser} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">Employee</span>
           
        </NavLink>
            <NavLink to="/complaints" className="item-link">
          <FontAwesomeIcon icon={faFile} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">Complaints</span>
           
        </NavLink>
             <NavLink to="/tracing" className="item-link">
          <FontAwesomeIcon icon={faFile} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">Tracing</span>
           
        </NavLink>
             <NavLink to="/reports" className="item-link">
          <FontAwesomeIcon icon={faFile} style={{ marginRight: '8px', color: "white" }} />
           <span className="link-text">Reports</span>
           
        </NavLink>
               <div 
          className="item-link logout-button"
          onClick={handleLogout}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            padding: "10px 15px",
            color: "white",
            textDecoration: "none",
            marginTop: "20px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "20px"
          }}
        >
          <FontAwesomeIcon icon={faSignOutAlt} style={{ marginRight: '8px', color: "#ff6b6b" }} />
          <span className="link-text" style={{ color: "#ff6b6b" }}>Logout</span>
        </div>
      </nav>
    </div>
  );
}

