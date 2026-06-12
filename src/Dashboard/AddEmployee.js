// components/AddEmployee.js
import { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../Context/EmployeeContext";

export default function AddEmployee() {
  const navigate = useNavigate();
  const { 
    loading, 
    errors, 
    governmentAgencies, 
    fetchGovernmentAgencies, 
    addEmployee 
  } = useEmployee();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    government_agencie_id: "",
    phone: "",
    national_id: "",
    permissions: [] 
  });

  const [sent, setSent] = useState(false);
  const [accept, setAccept] = useState(false);

  useEffect(() => {
    fetchGovernmentAgencies();
  }, [fetchGovernmentAgencies]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith("permissions")) {
      const permissionValue = value;
      setForm(prev => {
        const newPermissions = [...prev.permissions];
        
        if (checked) {
          if (!newPermissions.includes(permissionValue)) {
            newPermissions.push(permissionValue);
          }
        } else {
          const index = newPermissions.indexOf(permissionValue);
          if (index > -1) {
            newPermissions.splice(index, 1);
          }
        }
        
        return { ...prev, permissions: newPermissions };
      });
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    
    if (!sent) setSent(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setAccept(true);
    

    if (form.phone && form.phone.length < 10) {
      return;
    }
    
    try {
      await addEmployee(form);
      navigate('/employee');
    } catch (error) {
      console.error("Form submission error:", error);
    }
  }

  const textFields = [
    { key: "name", label: "Name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "password", label: "Password", type: "password" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "national_id", label: "National ID", type: "text" }
  ];

  const permissionOptions = [
    { value: "view_complaint", label: "View Complaint" },
    { value: "add_note", label: "Add Note" },
  ];

  return (
    <div className="background-container d-flex justify-content-center align-items-center">
      <div className="form-wrapper">
        <Form onSubmit={handleSubmit} className="w-200 mx-2 p-2">
          {textFields.map(({ key, label, type }) => (
            <Form.Group key={key} className="mb-3" controlId={key}>
              <Form.Label>{label}</Form.Label>
              <Form.Control
                name={key}
                type={type}
                value={form[key]}
                onChange={handleChange}
                required
                disabled={!sent && key !== "name"}
                placeholder={label}
                isInvalid={!!errors[key]}
              />
              <Form.Control.Feedback type="invalid">
                {errors[key]?.join(' ')}
              </Form.Control.Feedback>
              
            
              {key === 'phone' && form.phone.length < 10 && accept && (
                <p className="text-danger small mt-1">The mobile number must be at least 10 digits.</p>
              )}

             
              {key === 'national_id' && errors.national_id && accept && (
                <p className="text-danger small mt-1">The national ID number is already registered.</p>
              )}

            
              {key === 'phone' && errors.phone && accept && (
                <p className="text-danger small mt-1">The mobile phone is pre-registered</p>
              )}
            </Form.Group>
          ))}
          
          <Form.Group className="mb-3" controlId="government_agencie_id">
            <Form.Label>Government Agency</Form.Label>
            <Form.Select
              name="government_agencie_id"
              value={form.government_agencie_id}
              onChange={handleChange}
              required
              isInvalid={!!errors.government_agencie_id}
            >
              <option value="">Select Government Agency</option>
              {governmentAgencies.map((agency) => (
                <option key={agency.id} value={agency.id}>
                  {agency.name}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.government_agencie_id?.join(' ')}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Permissions</Form.Label>
            <div>
              {permissionOptions.map((permission) => (
                <Form.Check
                  key={permission.value}
                  type="checkbox"
                  id={permission.value}
                  name="permissions"
                  value={permission.value}
                  label={permission.label}
                  checked={form.permissions.includes(permission.value)}
                  onChange={handleChange}
                  className="mb-2"
                />
              ))}
            </div>
            {errors.permissions && (
              <div className="text-danger small">
                {errors.permissions.join(' ')}
              </div>
            )}
          </Form.Group>

          <Button 
            type="submit" 
            className="btn btn-primary" 
            disabled={!sent || loading}
          >
            {loading ? "loading.." : "save"}
          </Button>
        </Form>
      </div>
    </div>
  );
}