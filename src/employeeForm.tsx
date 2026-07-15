import React from "react";
import { addEmployee } from "./employeeSlice";
import { addEmployees } from "./employeeapi";
import {useDispatch } from "react-redux";


interface Props{
    employeeForm:{
        name:string,
        department:string,
        salary:string,
        experience:string
    };
    setEmployeeForm:React.Dispatch<React.SetStateAction<any>>;
    editingid:number
    updateHandler:()=>void,
    formLoading:boolean
    setFormLoading:React.Dispatch<React.SetStateAction<boolean>>;
    
}


const EmployeeForm=({employeeForm,setEmployeeForm,editingid,updateHandler,formLoading,setFormLoading}:Props)=>{
   
    const dispatch=useDispatch();
    

       const addHandler=async()=>{
                console.log("add button clicked")
            if(employeeForm.name.trim()==="" || employeeForm.department.trim()===""||
        employeeForm.salary.trim()===""|| employeeForm.experience.trim()===""){
                alert("please enter valid name and department");
                 return;
            }

        setFormLoading(true)
        console.log("loading after set:", formLoading);
        try{
            
             const newEmployee={
                id:Date.now(),
                name:employeeForm.name,
                department:employeeForm.department,
                salary:Number(employeeForm.salary),
                experience:Number(employeeForm.experience)
    
            }

            await addEmployees(newEmployee);
             dispatch(addEmployee(newEmployee));
            alert("Employee added successfully");
          
            setEmployeeForm({
                name: "",
                department: "",
                salary: "",
                experience: "" 
            })
            
        }
           
        finally{
            setFormLoading(false);
        }
            }
  
    return(
        <>
         <span>
                <label>name:</label>
                <input type="text" 
                  value={employeeForm.name}
                onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
               />
            </span>
            <span>
                <label>department:</label>
                <input type="text"
                value={employeeForm.department}
                 onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })}
                 />
            </span>
            <span>
                <label>salary:</label>
                <input type="number"
                value={employeeForm.salary} 
                onChange={(e) => setEmployeeForm({ ...employeeForm, salary:e.target.value })}
                 />
            </span>
            <span>
                <label>experience:</label>
                <input type="number" 
                onChange={(e) => setEmployeeForm({ ...employeeForm, experience: e.target.value})}
                value={employeeForm.experience} />
            </span>
            {
               editingid!==0?(<button onClick={updateHandler} disabled={formLoading}>update</button>):
              (<button type="button" onClick={addHandler} disabled={formLoading}>add</button>)
            
            }
            
            
            
        </>
    )
}

export default EmployeeForm;