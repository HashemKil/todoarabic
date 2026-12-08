const LoginForm = () => {
    return(
        <>
            <div className="bg-white border border-slate-200 flex justify-center">
                <form>
                    <label htmlFor="email">Email:</label>
                    <input id="email" type="email"/>
                    <label htmlFor="password">Password:</label>
                    <input id="password" type="password"/>
                    <button>Login</button>
                    <button>Create Account</button>
                </form>
            </div>
        </>
    );
}
export default LoginForm;