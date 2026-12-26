import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import rmlogo from "../assets/rm_logo.webp";
import { MyContext } from "./ContextState";
import useApi from "./CustomHttpClient";

function Login() {
  const api = useApi();
  const navigate = useNavigate();
  const [userRole,setRole]=useState("store_operator")
  const [Usern, setUsern] = useState("");
  const [Passw, setPassw] = useState("");
  const { setAuthToken, setStoreId, setUserRole } = useContext(MyContext);

  const loginHandler = async (event) => {
    event.preventDefault();
    const newu = Usern.trim();
    const newp = Passw.trim();
    const role=userRole;
    try {
      const response = await api.post(
        "http://localhost:5000/login",
        { username: newu, password: newp,role:role }
      );
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("authToken", data.jwt_token);
        localStorage.setItem("userRole", data.role);
        setAuthToken(data.jwt_token);
        setUserRole(data.role);
        if (data.role === "store_operator") {
          localStorage.setItem("storeId", data.store_id);
          setStoreId(data.store_id);
          navigate("/storeHome");
        } else if (data.role === "admin") {
          console.log("here too", data);
          navigate("/adminHome");
        }
      } else {
        navigate("/");
      }
    } catch (e) {
      console.log("test", `in Login.jsx result: ,${JSON.stringify(e)}`);
    }
  };

  return (
    <div className="h-screen flex flex-col h-screen">
      {/* <div className="bg-white flex flex-row sticky top-0 items-center">
        <div className="h-9">
        </div>
      </div> */}
      <div>
        <div className="flex items-center h-32 bg-pink-900 text-white">
          <img className="w-32 h-32 mr-8" src={rmlogo} alt="gege" />
          <div className="font-bold text-7xl">RETAIL MASTER</div>
        </div>
        <div className="font-work text-pink-900 text-9xl m-3">WELCOME</div>
        <div className="box-border bg-white-100 border-pink-500 shadow-2xl text-black font-medium h-auto w-1/4 mx-auto my-6 p-3">
          <form onSubmit={(e) => loginHandler(e)}>
            <label htmlFor="role" className="m-3 p-2 text-xl">
              Role
            </label>
            <select
            value={userRole}
            onChange={(e)=>setRole(e.currentTarget.value)}
              id="role"
              className="w-3/4 m-3 p-2 my-1 border-2 border-pink-100 rounded-xl"
            >
              <option value="admin">Admin</option>
              <option value="store_operator">Store</option>
            </select>
            <br />
            <label htmlFor="usernameid" className="m-3 p-2 text-xl">
              Username
            </label>
            <br />
            <input
              id="usernameid"
              type="text"
              className="w-3/4 m-3 p-2 my-1 border-2 border-pink-100 rounded-xl"
              autoComplete="true"
              required
              placeholder="Username"
              value={Usern}
              onChange={(e) => setUsern(e.target.value)}
            />
            <br />
            <label htmlFor="passwordid" className="m-3 p-2 my-1 text-xl">
              Password
            </label>
            <br />
            <input
              id="passwordid"
              type="password"
              className="w-3/4 m-3 p-2 my-1 mb-2 border-2 border-pink-100 rounded-xl"
              required
              placeholder="Password"
              value={Passw}
              onChange={(e) => setPassw(e.target.value)}
            />
            <br />
            <button
              type="submit"
              // onClick={(e)=>loginHandler(e)}
              // target="_blank"
              className="m-3 p-2 rounded-xl text-pink-900 bg-white focus:bg-pink-900  hover:bg-pink-900 focus:text-white hover:text-white border-2 border-pink-900 focus:border-white hover:border-white"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
