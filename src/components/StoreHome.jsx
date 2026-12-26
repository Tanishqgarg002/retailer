import { useNavigate, Outlet, useLocation } from "react-router-dom";

function StoreHome() {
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
        navigate("/storeHome");
      } else {
        navigate(newp);
      }
    } else {
      navigate(`/storeHome/${value}`);
    }
  };
  return (
    <div className="h-screen flex flex-col h-screen justify-between">
      <div className="flex flex-row sticky top-0">
        <div className="flex flex-row w-10/12 bg-cyan-950">
          <button
            onClick={topbuttonhandler}
            disabled={pathname.substring(0, 9) === "/home/pos"}
            data-value="pos"
            className={`w-1/6 ${
              pathname.substring(0, 9) === "/home/pos"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            }  text-white m-1 rounded p-3 text-center text-xl`}
          >
            <span className="underline">P</span>oint of Sale (POS)
          </button>
          <button
            disabled={pathname.substring(0, 11) === "/home/stock"}
            onClick={topbuttonhandler}
            data-value="stock"
            className={`w-1/6 ${
              pathname.substring(0, 11) === "/home/stock"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            } text-white m-1 rounded p-3 text-center text-xl`}
          >
            Manage Stock
          </button>
          <button
            disabled={pathname.substring(0, 10) === "/home/cust"}
            onClick={topbuttonhandler}
            data-value="cust"
            className={`w-1/6 ${
              pathname.substring(0, 10) === "/home/cust"
                ? "bg-cyan-500 "
                : "bg-cyan-700"
            } text-white m-1 rounded p-3 text-center text-xl`}
          >
            Manage C<span className="underline">u</span>stomer Accns
          </button>
          <button
            disabled={pathname.substring(0, 13) === "/home/setting"}
            onClick={topbuttonhandler}
            data-value="setting"
            className={`w-1/6 ${
              pathname.substring(0, 13) === "/home/setting"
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

export default StoreHome;
