import { createContext, useContext, useState } from "react"

// 1) first is to create context
const UserNameContext = createContext()


function HookDemo4()
{
    const [name,setName]=useState("Sachin")
    return(
        <>
        {/* 2) provide context */}
        <UserNameContext.Provider value={{name,setName}}>
        <h1>Hook Demo 4</h1>
        {name}
        <CompA/>
        </UserNameContext.Provider>
        </>
    )
}

function CompA()
{
    return(
        <>
        <h4>Comp A</h4>
        <CompB/>
        </>
    )
}

function CompB() 
{
    // 3) use context
    const {name,setName} = useContext(UserNameContext);

    return(
        <>
        <h4>Comp B</h4>
        Name : {name}
        <button onClick={()=>setName('Rahul')}>Change Name</button>
        </>
    )
}




export default HookDemo4