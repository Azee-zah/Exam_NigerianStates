import { useState } from "react";
import {useNavigate} from "react-router-dom"

function Signup() {
    const navigate = useNavigate();
    const [fullname, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleSignup(e) {
        e.preventDefault()

        const res = await fetch("http://localhost:8000/SignUp", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({fullname, email, password})
        })

        if(res.ok){
            alert("Signed up successfully")
            navigate('/')
        }else {
            alert("An error occurred. Try again!")
        }
    }

    return(
        <div >
            <form onSubmit={handleSignup} className="form">
                <input type="text" value={fullname} placeholder="Enter your fullname" onChange={(e) => setFullName(e.target.value)}/>

                <input type="text" value={email} placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)}/>

                <input type="text" value={password} placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)}/>

                <button type="submit">Sign Up</button>
            </form>

        </div>
    )
}

export default Signup