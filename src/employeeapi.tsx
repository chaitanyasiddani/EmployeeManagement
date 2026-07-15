import axios from "axios";
import type { Employee } from "./employee";

const url="http://127.0.0.1:8000/employees";

export const getEmployees=()=>{
        return axios.get(url);
}
export const addEmployees=(employee:Employee)=>{
    return axios.post(url,employee);
}
export const removeEmployees=(employee_id:number)=>{
        return axios.delete(`${url}/${employee_id}`)
}
export const updateEmployees=(employee_id:number,employee:Employee)=>{
    return axios.put(`${url}/${employee_id}`,employee)
}