// function FetchInfo(){

import { useEffect, useState } from "react";

// const Employee=[

//     {
//         EmpId:111,
//         EmpName:"Gautham",
//         Desig:"Developer",
//         Salary:50000
//     },

//      {
//         EmpId:112,
//         EmpName:"Parthiban",
//         Desig:"Developer",
//         Salary:50000
//     },
    

//      {
//         EmpId:113,
//         EmpName:"Shiva",
//         Desig:"Developer",
//         Salary:50000
//     },
    

//      {
//         EmpId:114,
//         EmpName:"Vignesh",
//         Desig:"Developer",
//         Salary:50000
//     }
    

// ]


// return(

//     <div>

// {
//     Employee.map((work) =>
    
//     <div>
//         <h1>{work.EmpId}</h1>
//         <h1>{work.EmpName}</h1>
//         <h1>{work.Desig}</h1>
//         <h1>{work.Salary}</h1>
//     <hr></hr>
//         </div>
//     )
// }


//     </div> 
//     )

    
// }

// export default FetchInfo;


function FetchInfo(){
    
    const [users,setUsers]=useState([]);

    useEffect(() =>{

        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response=>response.json())
        .then(data=>setUsers(data));
    },[]);


    
    return(

        <div>
            {
                users.map((u) =>
                    <div>
                        <h3>{u.id}.{u.name}</h3>
                        <p>{u.email}</p>
                        <hr></hr>



                    </div>
            )
            }


        </div>



    );
}
export default FetchInfo;