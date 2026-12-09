
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import * as authenticateActions from "../redux/actionCreators/authenticateActions";

const SignUpForm = () => {
    const dispatch = useDispatch();
    const { registered, error } = useSelector((state: any) => state.auth);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [mismatch, setMismatch] = useState(false);


    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if(password !== confirm){
            setMismatch(true);
            return;
        }
        setMismatch(false);
        dispatch(authenticateActions. register(name, email, password));
    };
    if(registered){
        return <Navigate to="/login" replace/>;
    }
    return( 
         <>
            <div className="flex flex-col items-center justify-center h-screen">
                <div className="w-full max-w-md bg-indigo-500 rounded-xl shadow-md py-8 px-8">
                    <h2 className="font-bold text-white mb-6 text-center">Sign up</h2>
                <form onSubmit={handleSubmit} className="flex flex-col" > 
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="name">Full Name:</label>
                    <input onChange={(e)=> setName(e.target.value)} className="ml-15 bg-white text-w border-0 rounded-md p-2 w-1/2 " id="name" type="text" required value={name}/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="email">Email:</label>
                    <input onChange={(e)=> setEmail(e.target.value)}  className="ml-24 bg-white text-w border-0 rounded-md p-2 w-1/2 " id="email" type="email" required value={email}/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Password:</label>
                    <input onChange={(e)=> setPassword(e.target.value)} className="ml-17 bg-white text-black border-0 rounded-md p-2 w-1/2" id="password" type="password" required value={password}/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Confirm Password:</label>
                    <input onChange={(e)=> setConfirm(e.target.value)}  className="bg-white text-black border-0 rounded-md p-2 w-1/2" id="cpassword" type="password" required value={password}/>
                    </div>
                    
                    <button type = "submit" className="border py-2 px-4 rounded-md text-white">Confirm</button>
                    <Link className="block text-center border py-2 px-4 rounded-md mt-2 text-white" to="/login">Already have an account?</Link>
                </form>
                </div>
            </div>
        </>
    );
}
export default SignUpForm;