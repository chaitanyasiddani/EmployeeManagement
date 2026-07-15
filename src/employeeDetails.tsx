import { useNavigate } from "react-router-dom";
import type  { RootState } from "./store";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const EmployeeDetails=()=>{
     const {id}=useParams();
     const navigate=useNavigate();
    const employeeEntries=useSelector((state:RootState)=>state.employeeDetails.employees);
    console.log(employeeEntries);
    const currentEmployee=employeeEntries.find(item=>item.id==Number(id));
    console.log(currentEmployee);
   

    return(
        <>
            <h2>Employeedetails</h2>
            <p>Employeeid:{currentEmployee?.id}</p>
            <div>
                {currentEmployee?.name}
                {currentEmployee?.department}
                {currentEmployee?.salary}
                {currentEmployee?.experience}
            </div>
            <button type="button" onClick={()=>navigate("/employees")}>back</button>
        </>
    )
}

export default EmployeeDetails;