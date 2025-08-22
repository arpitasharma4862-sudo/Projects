import axios from "axios"
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { userContext } from "../context/globalContext";

function EditUser()
{

    const params = useParams()
    const [UserData, setUserData] = useState({})
    const [formData, setformData] = useState({})
    const {header} = useContext(userContext);
    async function fetchUser()
    {
        const res = await axios.get(`http://localhost:8000/admin/editUser/${params.uid}`,header)
        setUserData(res.data.user)
    }

    useEffect(()=>{
        fetchUser()
    },[])


    function inpHandler(e)
    {
        setformData({...formData,[e.target.name]:e.target.value})
    }

    async function formHandler(e)
    {
        e.preventDefault()
        const res = await axios.patch(`http://localhost:8000/admin/editUser/${params.uid}`,formData,header)
        
        if(res.data.user)
            alert(res.data.msg)
    }

    


    return(
        <>
        <h1>Edit User Page</h1>
        <form onSubmit={formHandler}>
        <table class="table table-bordered w-50 mx-auto mt-5 table-info">
            <tbody>
                <tr>
                    <td>User Name</td>
                    <td><input type = "text" name = "unm" value={UserData.userName}/></td>
                </tr>
                <tr>
                    <td>Password</td>
                    <td><input type = "text" name = "pwd" defaultValue={UserData.password} onInput={inpHandler}/></td>
                </tr>
                <tr>
                    <td>Email Id</td>
                    <td><input type = "email" name = "mailId" defaultValue={UserData.emailId} onInput={inpHandler}/></td>
                </tr>
                <tr>
                    <td><input type="submit" name='subBtn' value='Update'/></td>
                </tr>
            </tbody>
        </table>
        </form>
        </>
    )
}

export default EditUser