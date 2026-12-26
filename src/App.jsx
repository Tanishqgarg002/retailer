import { Routes, Route, HashRouter } from "react-router-dom";
import Login from "./components/Login";
import RouteAuth from "./components/RouteAuth";
import HomeIndex from "./components/HomeIndex";
import HomePos from "./components/HomePos";
import OutletIndex from "./components/OutletIndex";
import Invoice from "./components/Invoice";
import HomeCust from "./components/HomeCust";
import Viewcustaccn from "./components/StoreViewCustAccn";
import HomeSetting from "./components/HomeSetting";
import ReceiptHome from "./components/ReceiptHome";
import ReceiptIndex from "./components/ReceiptIndex";
import HomeStock from "./components/HomeStock";
// import ViewInventory from './components/ViewInventory'
// import EditInv from './components/EditInv'
import EditaddCustaccn from "./components/EditaddCustaccn";
import NewInvoice from "./components/NewInvoice";
import Invoicedata from "./components/Invoicedata";
import ViewReceipt from "./components/ViewReceipt";
import ViewReceiptItemsPurchase from "./components/ViewReceiptItemsPurchase";
import UserInfo from "./components/UserInfo";
import Insights from "./components/Insights";
import NewCustaccn from "./components/NewCustaccn";
// import ImportStock from './components/ImportStock'
import StoreUpdateQty from "./components/StoreUpdateQty";
import FilterInventory from "./components/FilterInventory";
import AdminHome from "./components/AdminHome";
import StoreHome from "./components/StoreHome";
import SalesDashboardHome from "./components/SalesDashboardHome";
import AdminStockHome from "./components/AdminStockHome";
import AdminCustHome from "./components/AdminCustHome";
import AdminSettingsHome from "./components/AdminSettingsHome";
// import OldInvoice from './components/NewInvoiceold'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/">
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route
            path="storeHome"
            element={
              <RouteAuth>
                <StoreHome />
              </RouteAuth>
            }
          >
            <Route index element={<HomeIndex />} />
            <Route path="pos" element={<HomePos />}>
              <Route index element={<OutletIndex />} />
              <Route path="receipt" element={<Invoice />} />
            </Route>
            <Route path="stock" element={<HomeStock />}>
              <Route path="updateInventory" element={<StoreUpdateQty />} />
              <Route path="filterInventory" element={<FilterInventory />} />
              <Route
                path="viewpurchases"
                element={<ViewReceiptItemsPurchase />}
              />
              <Route
                path="purchasehistory"
                element={<ViewReceipt data={"purchasehistory"} />}
              />
            </Route>
            <Route path="cust" element={<HomeCust />}>
              <Route index element={<OutletIndex />} />
              <Route
                path="editaddcustomeraccn"
                element={<EditaddCustaccn from={"normalroute"} />}
              />
              <Route path="viewcustomeraccn" element={<Viewcustaccn />} />
              <Route
                path="purchasehistory"
                element={<ViewReceipt data={"purchasehistory"} />}
              />
            </Route>
            <Route path="setting" element={<HomeSetting />}>
              <Route index element={<OutletIndex />} />
              <Route path="userinfo" element={<UserInfo />} />
            </Route>
          </Route>
          <Route
            path="receipt"
            element={
              <RouteAuth>
                <ReceiptHome />
              </RouteAuth>
            }
          >
            <Route index element={<ReceiptIndex />} />
            <Route path="new" element={<NewInvoice />} />
            <Route path="old" element={<NewCustaccn />} />

            <Route path="held" element={<ReceiptIndex data={"held"} />} />
            <Route path="invoice" element={<Invoicedata />} />
          </Route>
          <Route
            path="/adminHome"
            element={
              <RouteAuth>
                <AdminHome />
              </RouteAuth>
            }
          >
            <Route index element={<HomeIndex />} />
            <Route
              path="sales"
              element={<SalesDashboardHome />}
            ></Route>
            <Route path="stock" element={<AdminStockHome />}></Route>
            <Route path="cust" element={<AdminCustHome />}></Route>
            <Route path="settings" element={<AdminSettingsHome />}></Route>
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
