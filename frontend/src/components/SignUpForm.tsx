
import { Link } from "react-router-dom";
const SignUpForm = () => {
    return( 
         <>
            <div className="flex flex-col items-center justify-center h-screen">
                <div className="w-full max-w-md bg-indigo-500 rounded-xl shadow-md py-8 px-8">
                    <h2 className="font-bold text-white mb-6 text-center">Sign up</h2>
                <form className="flex flex-col" > 
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="name">Full Name:</label>
                    <input className="ml-15 bg-white text-w border-0 rounded-md p-2 w-1/2 " id="name" type="text"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="email">Email:</label>
                    <input className="ml-24 bg-white text-w border-0 rounded-md p-2 w-1/2 " id="email" type="email"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Password:</label>
                    <input className="ml-17 bg-white text-black border-0 rounded-md p-2 w-1/2" id="password" type="password"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Confirm Password:</label>
                    <input className="bg-white text-black border-0 rounded-md p-2 w-1/2" id="cpassword" type="password"/>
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