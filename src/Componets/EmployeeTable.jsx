import React, { useState } from "react";
import './EmployeeTable.css'

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      image:"",
      name: "John ",
      gender: "Male",
      dob: "1995-06-15",
      state: "Tamil Nadu",
      active: true,
    },
    {
      id: 2,
      image:"",
      name: "Priya Sharma",
      gender: "Female",
      dob: "1998-03-20",
      state: "Andhra Pradesh",
      active: true,
    },
    {
     id: 3,
      image:"",
      name: "lakshmi",
      gender: "Female",
      dob: "1998-05-28",
      state: "Hyderbad",
      active: true,
    },
    {
     id: 4,
    image:"",
      name: "mohan",
      gender: "Male",
      dob: "1994-05-209",
      state: "Hyderbad",
      active: true,
    },
    {
     id: 5,
      image:"",
      name: "srinivasu",
      gender: "male",
      dob: "1992-03-20",
      state: "Andhra Pradesh",
      active: false,
    },
    {
     id: 6,
      image:"",
      name: "Durga",
      gender: "Female",
      dob: "1998-02-24",
      state: "Hyderbad",
      active: true,
    },

  ]);

  // Toggle Active/Inactive
  const toggleStatus = (id) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, active: !emp.active } : emp
      )
    );
  };

  // Delete employee
  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  // Print employee
  const printEmployee = (emp) => {
    window.print();
  };

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Profile</th>
            <th>Full Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>
                <img
                  src={emp.image}
                  alt={emp.name}
                  className="profile-img"
                />
              </td>
              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.dob}</td>
              <td>{emp.state}</td>
              <td>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={emp.active}
                    onChange={() => toggleStatus(emp.id)}
                  />
                  <span className="slider round"></span>
                </label>
              </td>
              <td>
                <button className="action-btn edit">Edit</button>
                <button
                  className="action-btn delete"
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
                <button
                  className="action-btn print"
                  onClick={() => printEmployee(emp)}
                >
                  Print
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable
