import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {Employee} from "./employee";

interface employeeState{
    employees:Employee[]
}
const initialState:employeeState={
    employees:[]
}
const EmployeeSlice=createSlice({
        name:"employees",
        initialState,
        reducers:{
             setEmployee:(state,action:PayloadAction<Employee[]>)=>{
                    state.employees=action.payload
            },
            addEmployee:(state,action:PayloadAction<Employee>)=>{
                state.employees.push(action.payload)
            },
            removeEmployee:(state,action:PayloadAction<number>)=>{
                state.employees=state.employees.filter(item=>item.id!==action.payload)
            },
            updateEmployee:(state,action:PayloadAction<Employee>)=>{
                const index=state.employees.findIndex(item=>item.id===action.payload.id)
                if(index!==-1){
                    state.employees[index]=action.payload
                }
            }
        }
        

})
export const{setEmployee,addEmployee,removeEmployee,updateEmployee}=EmployeeSlice.actions;
export default EmployeeSlice.reducer;