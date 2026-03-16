const SignUp = ({setToggle}) => {
    return (
        <div className='h-[73%] w-[30%] bg-white rounded-2xl flex flex-col py-9 px-13' >
            <h1 className='text-3xl font-bold text-center'>Create Account</h1>
            <p className='mt-2 opacity-70 text-center'>Join us today</p>
            <form className='mt-2'>

                <h3 className='mt-3'>Full name</h3>
                <input className='border p-4 rounded-2xl mt-1 h-[50px] w-[100%] ' type="text" placeholder='Enter your name' />

                <h3 className='mt-4'>Email</h3>
                <input className='border p-4 rounded-2xl mt-1 h-[50px] w-[100%] ' type="email" placeholder='you@example.com' />

                <h3 className='mt-4'>Password</h3>
                <input className='border p-4 rounded-2xl mt-1 h-[50px] w-[100%] ' type="password" placeholder='.....' />

                <button type='submit' className='border rounded-2xl mt-5 h-[50px] w-[100%] bg-black text-white'>Sign up</button>

                <p className='text-center mt-6 text-black/60 text-m'>Already have an account?
                <button  onClick={()=> setToggle(false)} className='text-black ml-2'>  Sign in</button ></p>
            </form>
        </div>
    )
}

export default SignUp