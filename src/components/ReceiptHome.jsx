/* eslint-disable prettier/prettier */
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { MyContext } from "./ContextState";
import { useContext } from "react";

function ReceiptHome() {
  const location = useLocation();
  const { pathname } = location;
  const { rows } = useContext(MyContext);

  const navigate = useNavigate();
  function topbuttonhandler(event) {
    // event.preventDefault()
    const value = event.target.dataset.value;
    if (!localStorage.getItem("loggedin")) {
      navigate("/");
    }
    if (value === "") {
      navigate("/storeHome/pos");
    } else {
      navigate(`/receipt/${value}`, { state: { from: "home" } });
    }
  }
  return (
    <div className="h-screen flex flex-col h-screen justify-between">
      <div className="flex flex-row sticky top-0">
        <div className="flex w-10/12 bg-cyan-950">
          {/* <button
              disabled={pathname === '/receipt/old'}
              onClick={topbuttonhandler}
              data-value="old"
              className={`w-1/6 ${pathname==='/receipt/old'?'bg-cyan-400':'bg-cyan-500'} m-1 rounded p-3 text-center text-white text-xl`}
            >
              old r
            </button> */}
          <button
            disabled={pathname === "/receipt/new"}
            onClick={topbuttonhandler}
            data-value="new"
            className={`w-1/6 ${
              pathname === "/receipt/new" ? "bg-cyan-400" : "bg-cyan-500"
            } m-1 rounded p-3 text-center text-white text-xl`}
          >
            new
          </button>
          <button
            disabled={rows.length === 0}
            onClick={() => {
              try {
                if (pathname === "/receipt" || pathname === "/receipt/") {
                  rows.forEach(async (item) => {
                    let result = await window.electron.ipcRenderer.invoke(
                      "editinfo",
                      {
                        type: "deletereceipt",
                        value: item.original.receipt_id,
                      }
                    );
                    if (!result.status) {
                      throw result.error;
                    }
                    result = await window.electron.ipcRenderer.invoke(
                      "editinfo",
                      {
                        type: "deletereceiptitems",
                        value: item.original.receipt_id,
                      }
                    );
                    if (!result.status) {
                      throw result.error;
                    }
                  });
                } else if (
                  pathname === "/receipt/held" ||
                  pathname === "/receipt/held/"
                ) {
                  rows.forEach(async (item) => {
                    let result = await window.electron.ipcRenderer.invoke(
                      "editinfo",
                      {
                        type: "deleteheldrow",
                        value: item.original.receipt_id,
                      }
                    );
                    if (!result.status) {
                      throw result.error;
                    }
                  });
                }
                window.location.reload();
                // setreceiptdata([...receiptdata.slice(0,row.index),...receiptdata.slice(row.index+1)])
              } catch (error) {
                console.log(
                  "test",
                  `Error occured in ReceiptHome.jsx while deleting receipt(s), ${error.message}`
                );
              }
            }}
            data-value="delete"
            className={`w-1/6 ${
              rows.length === 0 ? "bg-cyan-500" : "bg-cyan-400"
            } m-1 rounded p-3 text-center text-xl text-white`}
          >
            Delete
          </button>

          <button
            disabled={pathname === "/receipt/held"}
            onClick={topbuttonhandler}
            data-value="held"
            className={`w-1/6  ${
              pathname === "/receipt/held" ? "bg-cyan-400" : "bg-cyan-500"
            } m-1 rounded p-3 text-center text-xl text-white`}
          >
            Held
          </button>
          <button
            disabled={pathname === "/receipt/" || pathname === "/receipt"}
            onClick={() => navigate("/receipt/")}
            data-value="cancel"
            className={`w-1/6 ${
              pathname === "/receipt/" || pathname === "/receipt"
                ? "bg-cyan-500"
                : "bg-cyan-400"
            } m-1 rounded p-3 text-center text-xl text-white`}
          >
            Cancel
          </button>
        </div>
        <button
          onClick={topbuttonhandler}
          data-value=""
          tabIndex={-1}
          className="p-3 h-28 w-2/12 bg-cyan-500 text-white font-bold text-4xl text-center text-white"
        >
          RETAIL
          <br /> MASTER
        </button>
      </div>

      <Outlet />
    </div>
  );
}

export default ReceiptHome;
