import React, { useState } from "react";
import './Dashboard.css'
import EmployeeTable from "../Componets/EmployeeTable";
import EmployeeForm from "../Componets/EmployeeForm";
import Fotter from "../Componets/Fotter";



const Dashboard = () => {

  const [search, setSearch] = useState("");


  const [employees] = useState([
    { id: 1, name: "John", active: true },
    { id: 2, name: "Priya", active: false },
    { id: 3, name: "Amit", active: true },
    { id: 4,name:"mohan",  active:true},
    { id:5,name:"harsha",  active:true},
    { id:6,name:"kalaki",active:true}
  ]);

  const total = employees.length;
  const active = employees.filter(e => e.active).length;
  const inactive = total - active;
  

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          Employee Dashboard
        </div>
        
<div className="search-area">
          <input 
            type="text" 
            placeholder="Search employee..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />
              
          
          <button>Search</button>
        </div>

      </nav>
      
      {/* DASHBOARD SUMMARY */}
      <div className="sum">
      <h2>Dashboard summery</h2>
      </div>
      <div className="summary">
        

        <div className="card">
          <h4>Total Employees</h4>
          <h2>{total}</h2>
        </div>

        <div className="card">
          <h4>Active Employees</h4>
          <h2>{active}</h2>
        </div>

        <div className="card">
          <h4>Inactive Employees</h4>
          <h2>{inactive}</h2>
        </div>

      </div>
      
       <EmployeeTable 
      
      />
       <EmployeeForm/>
       <Fotter/>


    </div>
  );
};

export default Dashboard;

