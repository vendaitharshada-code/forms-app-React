import {useRef} from "react"
export default function RefDemo(){
    const nameRef=useRef();
    const focusName=()=>{
        nameRef.current.focus();

    }
    const fetchName=()=>{
        const n=nameRef.current.value;
        console.log("name is"+n)
    }

    return<div>
        Name <input type="text" ref={nameRef}></input>
        <button onClick={focusName}>focus</button>
        <button onClick={fetchName}>fetch</button>

    </div>
}