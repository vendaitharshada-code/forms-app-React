import { useState} from "react";
export default function Register(){
    const [name,setName]=useState();
    const [password,setPassword]=useState();
    const [email,setEmail]=useState();
    const [city,setCity]=useState();
    const updateName=(e)=>{
        setName(e.target.value);
    }
    const updatepassword=(e)=>{
        setPassword(e.target.value);
    }
    const updateEmail=(e)=>{
        setEmail(e.target.value);
    }
    const updateCity=(e)=>{
        setCity(e.target.value);
    }
    const register=(event)=>{
        event.preventDefault();
        console.log("saved");
        console.log(name+" "+email+" "+password+" "+city);

        let user={
            name,password,email,city
        }
        console.log(user)

        let user1={
            "username":name,
            "password":password,
            "emailid":email,
            "address":city
        }
        console.log(user1)
    }
    return<div>
        <h2>Controller Comp Register</h2>
        <form onSubmit={register}>
            <table align="center">
                <tr>
                    <td>Name</td>
                    <td><input type="text" onChange={updateName}></input></td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td><input type="text" onChange={updatePassword}></input></td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td><input type="text" onChange={updateEmail}></input></td>
                </tr>
                <tr>
                    <td>Select City</td>
                    <td>
                        <select onChange={updateCity}>
                            <option>Pune</option>
                            <option>Mumbai</option>
                            <option>Delhi</option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td><input type="reset"></input></td>
                    <td><input type="submit" value="Register"></input></td>
                </tr>
            </table>
        </form>
    </div>
}