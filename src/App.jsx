import { useState } from 'react';
import './App.css'
import Todocompo from './components/todocompo';
import Createtask from './components/createtask';


const App = () =>
{
const [Todoarray, setTodoarray] = useState([
   {id: 1, task: "bca1"},
   {id: 2, task: "bca2"},
   {id: 3, task: "bca3"},
   {id: 4, task: "bca4"},
]);

const neww = (task) =>
{
   setTodoarray([...Todoarray, task]);
}

   return(
      <>
      <div className='box'>
         <Createtask info={neww} />
    <Todocompo  data={Todoarray}/>
    
    </div>
      
      </>
   )
}

export default App;