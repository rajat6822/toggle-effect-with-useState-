import SignUp from './components/SignUp'
import SignIn from './components/SignIn'
import { useState } from 'react'

const App = () => {

  const [Toggle, setToggle] = useState(true)

  return (
    <div className='h-[100vh] w-[100vw] flex items-center justify-center bg-orange-300 shadow-2xl'>
      {
        Toggle?<SignUp setToggle={setToggle}/>:<SignIn setToggle={setToggle}/>
      }
    </div>
  )
}

export default App