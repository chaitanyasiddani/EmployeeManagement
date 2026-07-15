
import React from "react";
import type { Employee } from "./employee";
import { Link } from "react-router-dom";


interface eventprops{
    removeHandler:(id:number)=>void,
    editHandler:(employee:Employee)=>void,
    employee:Employee,
    
}
const EmployeeCard=React.memo(({removeHandler,editHandler,employee}:eventprops)=>{
        console.log("EmployeeCard Rendered",employee.name)
     return (
        <>
              <p>{employee.name}</p>
              <p>{employee.department}</p>
              <p>{employee.salary}</p>
              <p>{employee.experience}</p>
              <button onClick={()=>removeHandler(employee.id)}>delete</button>
              <button onClick={()=>editHandler(employee)}>edit</button>
              <Link to={`/employees/${employee.id}`}>EmployeeDetails</Link>
           
        </>
    )
}
)
export default EmployeeCard;