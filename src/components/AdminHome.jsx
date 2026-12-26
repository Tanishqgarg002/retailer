import { useNavigate, Outlet, useLocation } from "react-router-dom";

function AdminHome() {
  const location = useLocation();
  const { pathname } = location;
  const navigate = useNavigate();

  const topbuttonhandler = (event) => {
    const value = event.currentTarget.dataset.value;
    const loginstate = localStorage.getItem("loggedin");
    if (!loginstate) {
      navigate("/");
      return; 
    }
    if (value === "back") {
      const newp = pathname.substring(0, pathname.lastIndexOf("/"));
      if (newp === "") {
        navigate("/adminHome");
      } else {
        navigate(newp);
      }
    } else {
      navigate(`/adminHome/${value}`);
    }
  };
  return (
    <div className="h-screen flex flex-col h-screen justify-between">
      <div className="flex flex-row sticky top-0">
        <div className="flex flex-row w-10/12 bg-cyan-950">
          <button
            onClick={topbuttonhandler}
            disabled={pathname.substring(0, 9) === "/adminHome/pos"}
            data-value="sales"
            className={`w-1/6 ${
              pathname.substring(0, 9) === "/adminHome/pos"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            }  text-white m-1 rounded p-3 text-center text-xl`}
          >
            Sales Dashboard
          </button>
          <button
            disabled={pathname.substring(0, 11) === "/adminHome/stock"}
            onClick={topbuttonhandler}
            data-value="stock"
            className={`w-1/6 ${
              pathname.substring(0, 11) === "/adminHome/stock"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            } text-white m-1 rounded p-3 text-center text-xl`}
          >
            Manage Stock
          </button>
          <button
            disabled={pathname.substring(0, 10) === "/adminHome/cust"}
            onClick={topbuttonhandler}
            data-value="cust"
            className={`w-1/6 ${
              pathname.substring(0, 10) === "/adminHome/cust"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            } text-white m-1 rounded p-3 text-center text-xl`}
          >
            Manage C<span className="underline">u</span>stomer Accns
          </button>
          <button
            disabled={pathname.substring(0, 13) === "/adminHome/setting"}
            onClick={topbuttonhandler}
            data-value="settings"
            className={`w-1/6 ${
              pathname.substring(0, 13) === "/adminHome/setting"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            } text-white m-1 rounded p-3 text-center text-xl`}
          >
            S<span className="underline">e</span>ttings
          </button>
          {/* <button
            // disabled={pathname.substring(0,13) === '/home/setting'}
            onClick={topbuttonhandler}
            data-value="insights"
            className="w-1/6 bg-cyan-700 text-white m-1 rounded p-3 text-center text-xl"
          >
            GenAI Insights
          </button> */}
        </div>
        <button
          onClick={topbuttonhandler}
          data-value="back"
          tabIndex={-1}
          className="p-3 h-28 w-2/12 bg-cyan-700 text-white font-bold text-4xl text-center"
        >
          RETAIL
          <br /> MASTER
        </button>
      </div>
      <Outlet />
    </div>
  );
}

export default AdminHome;
