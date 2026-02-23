import {useRef} from "react";
export default function Signup()
{
    const nameRef=useRef();
    const passRef=useRef();
    const mailRef=useRef();
    const cityRef=useRef();

    const signup=(event)=>{
        event.preventDefault();
        console.log("saved")

        console.log(nameRef.current.value);
        console.log(passRef.current.value);
        console.log(mailRef.current.value);
        console.log(cityRef.current.value);

        let user={
            "username":nameRef.current.value,
            "password":passRef.current.value,
            "emailid":mailRef.current.value,
            "address":cityRef.current.value,
        }
        console.log(user);
    }
    return<div>
        <h2>UnControlled Signup Form</h2>

        <form onsubmit={signup}>
            <table align="center">
                <tr>
                    <td>Name</td>
                    <td><input type="text" ref={nameRef}></input></td>
                </tr>
                <tr>
                    <td>Password</td>
                    <td><input type="text" ref={passRef}></input></td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td><input type="text" ref={mailRef}></input></td>
                </tr>
                <tr>
                    <td>Select City</td>
                    <td>
                        <select ref={cityRef}>
                            <option>Pune</option>
                            <option>Mumbai</option>
                            <option>Delhi</option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td><input type="reset"></input></td>
                    <td><input type="submit" value="Signup"></input></td>
                </tr>
            </table>
        </form>
    </div>
}