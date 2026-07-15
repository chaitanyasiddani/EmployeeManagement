import EmployeeList from './employeelist'
import './App.css'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import NavBar from './navbar';
import EmployeeDetails from './employeeDetails';

function App() {
  

  return (
   
    <Router>
     
      <Routes>
        <Route path="/" element={<NavBar/>}/>
          <Route path="/employees/:id" element={
            <EmployeeDetails/>
          }/>
          <Route path="/employees" element={
            <><EmployeeList/>
           </>}/> 
      </Routes>
   
    </Router>
    
    
  
    
  )
}

export default App
