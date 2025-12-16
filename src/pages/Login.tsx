const Login = () => {
  return (
    <div className="p-5 w-full ">
      <form
        action="
   "
        className="flex flex-col items-center p-2 h-screen"
      >
        <div className="flex flex-col m-2 w-full">
          <label htmlFor="email addres" className="text-xl">
            Email Address
          </label>
          <input className="outline  rounded-md" type="text" id="email" />
        </div>
        <div className="flex flex-col m-2 w-full">
          <label htmlFor="email addres" className="text-xl">
            Password
          </label>
          <input className="outline  rounded-md" type="text" id="email" />
        </div>
        <input
          type="submit"
          className="p-2 text-white rounded-md mt-5 w-[40%] bg-[#4958de]"
        />
        <h1>or</h1>
        <button>Sign-in</button>
      </form>
    </div>
  );
};

export default Login;
