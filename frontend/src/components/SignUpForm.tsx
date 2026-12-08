

const SignUpForm = () => {
    return( 
        <>
            <div className="bg-white border border-slate-200 flex justify-center">
                <form>
                    <label htmlFor="name">Full Name:</label>
                    <input id="name" type="text"/>
                    <label htmlFor="email">Email:</label>
                    <input id="email" type="email"/>
                    <label htmlFor="password">Password:</label>
                    <input id="password" type="password"/>
                    <label htmlFor="telephone">Telephone Number:</label>
                    <input id="telephone" type="text"/>
                    <label htmlFor="birthDate">Birth Date:</label>
                    <input id="birthDate" type="date"/>
                    
                </form>
            </div>
        </>
    );
}
export default SignUpForm;