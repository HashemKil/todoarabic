

const SignUpForm = () => {
    return( 
         <>
            <div className="flex flex-col items-center justify-center h-screen">
                <div className="w-full max-w-md bg-indigo-500 rounded-xl shadow-md py-8 px-8">
                    <h2 className="font-bold text-white mb-6 text-center">Sign up</h2>
                <form className="flex flex-col" > 
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="name">Full Name:</label>
                    <input className="bg-white text-w border-0 rounded-md p-2 w-1/2 " id="name" type="text"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="email">Email:</label>
                    <input className="bg-white text-w border-0 rounded-md p-2 w-1/2 " id="email" type="email"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Password:</label>
                    <input className="bg-white text-black border-0 rounded-md p-2 w-1/2" id="password" type="password"/>
                    </div>
                    <div className="flex space-x-4 mb-4">
                    <label className="text-white" htmlFor="password">Confirm Password:</label>
                    <input className="bg-white text-black border-0 rounded-md p-2 w-1/2" id="cpassword" type="password"/>
                    </div>
                    
                    <button className="border py-2 px-4 rounded-md text-white">Login</button>
                    <button className="border py-2 px-4 rounded-md mt-2 text-white">Create Account</button>
                </form>
                </div>
            </div>
        </>
    );
}
export default SignUpForm;