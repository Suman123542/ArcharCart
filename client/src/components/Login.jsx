import React from 'react'
import { useAppContext } from "../context/AppContext";

const Login = () => {
    const {setShowUserLogin ,setUser} =useAppContext();
     const [state, setState] = React.useState("login")

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({
            email:"suman@gmail.com",
            name:"suman"
        })
        setShowUserLogin(false)

    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
  return (
  <div onClick={()=>setShowUserLogin(false)} className="fixed inset-x-0 top-[72px] bottom-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    
    {/* LOGIN BOX */}
    <form onClick={(e)=>e.stopPropagation()}
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white rounded-2xl px-8 py-8 shadow-xl"
    >
      <h1 className="text-black text-3xl font-medium text-center">
        <span className='text-primary'>User   </span>
        {state === "login" ? "Login" : "Sign up"}
      </h1>

      <p className="text-gray-600 text-sm mt-2 text-center">
        Please sign in to continue
      </p>

      {state !== "login" && (
        <div className="flex items-center mt-6 w-full border border-gray-300 h-12 rounded-full pl-4 gap-2">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full bg-transparent text-black placeholder-gray-500 outline-none"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
      )}

      <div className="flex items-center w-full mt-4 border border-gray-300 h-12 rounded-full pl-4 gap-2">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full bg-transparent text-black placeholder-gray-500 outline-none"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex items-center mt-4 w-full border border-gray-300 h-12 rounded-full pl-4 gap-2">
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full bg-transparent text-black placeholder-gray-500 outline-none"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mt-4 text-right">
        <button type="button" className="text-sm text-primary hover:underline">
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        className="mt-4 w-full h-11 rounded-full text-white bg-primary hover:bg-primary-500 transition"
      >
        {state === "login" ? "Login" : "Sign up"}
      </button>

      <p
        onClick={() =>
          setState((prev) => (prev === "login" ? "register" : "login"))
        }
        className="text-gray-600 text-sm mt-4 text-center cursor-pointer"
      >
        {state === "login"
          ? "Don't have an account?"
          : "Already have an account?"}
        <span className="text-indigo-600 hover:underline ml-1">
          Click here
        </span>
      </p>
    </form>
  </div>
);

  
}

export default Login