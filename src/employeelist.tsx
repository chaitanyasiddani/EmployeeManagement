    import  { useState, useCallback ,useMemo} from "react";

    import type { Employee } from "./employee";
    import {useSelector,useDispatch} from "react-redux";
    import { removeEmployee,updateEmployee } from "./employeeSlice";
    import type { RootState } from "./store";
    import { removeEmployees,updateEmployees } from "./employeeapi";
    import SearchBar from "./searchBar";
    import useFetchEmployees from "./useFetchEmployees";
    import EmployeeForm from "./employeeForm";
    import EmployeeCard from "./employeeCard";



    const EmployeeList = () => {
        
        const employeesDetails=useSelector((state:RootState)=>state.employeeDetails.employees);
        const dispatch=useDispatch();
        const [editingid,setEditingid]=useState(0);
        const[searchValue,setSearchvalue]=useState("");
       
        const[formLoading,setFormLoading]=useState(false);
        
        const [employeeForm, setEmployeeForm] = useState({
                name: "",
                department: "",
                salary: "",
                experience: ""
            })
      const{loading,error,fetchEmployees}=useFetchEmployees();
        
            


        const removeHandler=useCallback(async(id:number)=>{
            const confirmDelete=window.confirm("Are you sure want to delete?");
            if(!confirmDelete){
                return
            }   
                await removeEmployees(id)
                dispatch(removeEmployee(id));
                alert("Employee deleted Successfully")
        },[dispatch])


        const editHandler=useCallback((item:Employee)=>{
            setEditingid(item.id)
            setEmployeeForm({
            name:item.name,
                department:item.department,
                salary:String(item.salary),
                experience:String(item.experience)

            })
        },[])

        const updateHandler=useCallback(async()=>{
            setFormLoading(true);
            const updatedEmployee={
                id:editingid,
                name:employeeForm.name,
                department:employeeForm.department,
                salary:Number(employeeForm.salary),
                experience:Number(employeeForm.experience)
            }
            try{
                await  updateEmployees(editingid,updatedEmployee)
            dispatch(updateEmployee(updatedEmployee));
            alert("Employee updated successfully")
            }finally{
                
            setFormLoading(false);
            }
               setEmployeeForm({
                name: "",
                department: "",
                salary: "",
                experience: "" 
            })
        
        },[dispatch,editingid,employeeForm])


        const filteredEmployees=useMemo(()=>{
            const filteringEmployees=employeesDetails.filter(item=>item.name.toLowerCase().includes(searchValue.toLowerCase()));
            const sortedEmployees=[...filteringEmployees].sort((a:Employee,b:Employee) => a.salary-b.salary);
            return sortedEmployees
        },[employeesDetails,searchValue])


        const totalSalary=useMemo(()=>{
            return  filteredEmployees.reduce((acc,item)=>acc+item.salary,0)
        },[filteredEmployees])
        
       
        
        if(error){
            return <h2>{error}</h2>
        }


        return (
            <>
                    {loading && <h2>loading...</h2>}
                    <EmployeeForm 
                    employeeForm={employeeForm}
                    setEmployeeForm={setEmployeeForm}
                    editingid={editingid}
                    updateHandler={updateHandler}
                    formLoading={formLoading}
                    setFormLoading={setFormLoading}/>

                    <SearchBar searchValue={searchValue} setSearchValue={setSearchvalue}/>
            
                    {
                    filteredEmployees.length>0?(
                        filteredEmployees.map((item:Employee)=> <div key={item.id}>
                                <EmployeeCard
                                    removeHandler={removeHandler} 
                                    editHandler={editHandler}
                                    employee={item}/>
                            </div>)
                    ):(
                        <p>No employees found</p>
                    )
                            
                    }
                                
                    {
                    filteredEmployees.length>0?<p>{totalSalary}</p>:<p>{0}</p>
                    }   
                    <button type="button" onClick={fetchEmployees}>refresh</button>
            </>
        )

    }

    export default EmployeeList;