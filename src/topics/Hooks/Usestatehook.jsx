import { useState } from "react";

const Usestatehook = () => {
            //toplevel
            //! const[intial values,update function]=useState(intial values)
            // const data=useState()
            // console.log(data)

            const [count,setCount]=useState(0)
            const updateCount=()=>{
                setCount(count+1)
            }
         

             const nestedfunction = () => {
                //sub level
             }
    return (
        <div>
            <h1>Usestatehook</h1>
            <h1>{count}</h1>
            <button onClick={updateCount}>Update Count</button>
        </div>
    )
}

export default Usestatehook;