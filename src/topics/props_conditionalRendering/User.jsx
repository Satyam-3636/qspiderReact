


// const User=(props)=>{
//   const {data:{user,age,email,bike}}=props
// return (
//     <div>
//         {
//             bike && <img src={bike} alt={user} width={400}/>
//         }
//        <h1>{user}</h1>
//         <hr />
//         {/* <p>Name: {user}</p>
//         <p>Age: {age}</p>
//         <p>Email: {email}</p>
//         <p>Bike: {bike}</p> */}

//     </div>

// )
// }

// export default User;

import React from "react";

const User=(props)=>{
  const {data:{user,age,email,bike}}=props
  console.log(user)
return (
    <div>
        {
            bike && <img src={bike} alt={user} width={400}/>
        }
       <h1>{user}</h1>
        <hr />
        {/* <p>Name: {user}</p>
        <p>Age: {age}</p>
        <p>Email: {email}</p>
        <p>Bike: {bike}</p> */}

    </div>

)
}

export default User;