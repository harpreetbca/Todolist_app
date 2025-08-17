import { useState } from "react";

const Createtask = ({info}) =>
{
    const [task, setTask] = useState("");

    const newtask = (event) =>
    {
event.preventDefault();
const newdata = {
    id: Math.random(),   // to provide the new tasks a random id every time
    task: task,
}
    info(newdata);
    setTask("");
    };

    return(
        <>
        <form onSubmit={newtask}>
            <input 
            type="text"
            placeholder="Enter new task here"
            value={task}
            onChange={(e) =>
            {
                setTask(e.target.value);  //it will change the value in the task at the same time the user typing
            }
            } className="field"/>

            <button type="submit" className="button1">Submit</button>
        </form>
        </>
    );
};

export default Createtask;