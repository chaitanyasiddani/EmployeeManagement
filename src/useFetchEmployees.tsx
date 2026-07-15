import { setEmployee } from "./employeeSlice";
import { useDispatch } from "react-redux";
import axios from "axios";
import { useEffect, useState,useCallback} from "react";



const useFetchEmployees = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const dispatch = useDispatch();

    

        const fetchEmployees = useCallback(async () => {
            try {
                setLoading(true);
                

                const response = await axios.get("http://127.0.0.1:8000/employees")
                dispatch(setEmployee(response.data));
            }
            catch (err) {
                setError("Failed to load employees")
                console.log(err)

            } finally {
                setLoading(false)
            }
        },[dispatch]);

        useEffect(() => {
        fetchEmployees();
      
    }, [fetchEmployees])

    return { loading, error,fetchEmployees }
}

export default useFetchEmployees;

