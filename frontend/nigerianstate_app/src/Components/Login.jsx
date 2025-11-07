import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleLogin(e) {
        e.preventDefault()

        const res = await fetch("http://localhost:8000/Log_in", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        })

        if(res.ok){
            alert("Logged in successfully")
            navigate('/Dashboard')
        }else {
            alert("An error occurred. Try again!")
        }
    }

    function handleSign() {
        navigate('/SignUp')
    }

    return(
        <div >
            <form onSubmit={handleLogin} className="form">
                <input type="text" value={email} placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)}/>

                <input type="text" value={password} placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)}/>

                <button type="submit">Log In</button>
                <button onClick={handleSign} type="submit">SignUp instead</button>
            </form>

        </div>
    )
}
export default Login