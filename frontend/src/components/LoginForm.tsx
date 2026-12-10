import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate} from "react-router-dom";
import * as authenticateActions from "../redux/actionCreators/authenticateActions";
import { useState } from "react";


const LoginForm = () => {
    const dispatch = useDispatch();
    const {user, error} = useSelector((state: any)=>state.auth);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = (event: React.FormEvent)=>{
        event.preventDefault();
        dispatch(authenticateActions. login(email, password));
    };
    if(user){
        return <Navigate to="/" replace/>;
    }
    return(
        <>
            <div className="flex flex-col items-center justify-center h-screen">
                <div className="w-full max-w-md bg-indigo-500 rounded-xl shadow-md py-8 px-8">
                    <h2 className="font-bold text-white mb-6 text-center">Login</h2>
                <form onSubmit={handleSubmit} className="flex flex-col" > 
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="email">Email:</label>
                    <input  onChange={(e) => setEmail(e.target.value)} className="ml-8 bg-white text-black border-0 rounded-md p-2 w-1/2 " id="email" type="email" required value={email} />
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Password:</label>
                    <input  onChange={(e) => setPassword(e.target.value)} className="bg-white text-black border-0 rounded-md p-2 w-1/2" id="password" type="password" required value={password}/>
                    </div>
                    
                    <button type="submit" className="border py-2 px-4 rounded-md text-white">Login</button>
                    <Link className="block text-center border py-2 px-4 rounded-md mt-2 text-white"to="/Register">Create an account</Link>
                </form>
                </div>
            </div>
        </>
    );
}
export default LoginForm;