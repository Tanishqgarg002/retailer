/* eslint-disable prettier/prettier */
import { useEffect, useRef, useState } from "react";
import NewCustaccn from "./EditaddCustaccn";
import { useLocation, useNavigate } from "react-router-dom";
import ReactDOMServer from "react-dom/server";
import { debounce } from "lodash";
import useApi from "./CustomHttpClient";

function InvoiceData({ invoiceInfo }) {
  const inWords = (totalvalue) => {
    if (totalvalue === 0) {
      return " Zero";
    }
    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninty",
    ];
    const upto20 = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    if (totalvalue >= 10000000) {
      return (
        inWords(Math.floor(totalvalue / 10000000)) +
        " Crore" +
        inWords(totalvalue % 10000000)
      );
    } else if (totalvalue >= 100000) {
      return (
        inWords(Math.floor(totalvalue / 100000)) +
        " Lakh" +
        inWords(totalvalue % 100000)
      );
    } else if (totalvalue >= 1000) {
      return (
        inWords(Math.floor(totalvalue / 1000)) +
        " Thousand" +
        inWords(totalvalue % 1000)
      );
    } else if (totalvalue >= 100) {
      return (
        inWords(Math.floor(totalvalue / 100)) +
        " Hundred" +
        inWords(totalvalue % 100)
      );
    } else if (totalvalue >= 20) {
      return (
        " " +
        tens[Math.floor(totalvalue / 10)] +
        " " +
        upto20[Math.floor(totalvalue % 10)]
      );
    } else if (totalvalue >= 0) {
      return " " + upto20[Math.floor(totalvalue)];
    } else {
      return "";
    }
  };

  return (
    <div className="mx-auto A4 p-2 bg-white">
      <div className="flex justify-between mb-4">
        <div className="flex flex-col w-1/2">
          <div className="font-bold text-4xl mb-4">{invoiceInfo.firmname}</div>
          <div className="text-base mb-1">Address: {invoiceInfo.firmaddr}</div>
          <div className="mb-1">
            State:{" "}
            {invoiceInfo.firmstate.charAt(0).toUpperCase() +
              invoiceInfo.firmstate.slice(1)}
          </div>
          <div className="mb-1">GSTIN: {invoiceInfo.firmgstin} </div>
          <div className="mb-1">E-Mail: {invoiceInfo.firmemail}</div>
          <div>Contact: {invoiceInfo.firmphoneno}</div>
        </div>
        <div className="flex flex-col w-1/3">
          <div className="font-bold text-4xl mb-4">Invoice</div>
          <div className="flex mb-2">
            <div className="w-1/2">Invoice Type:</div>
            <div className="w-1/2">{invoiceInfo.invoicetype}</div>
          </div>
          <div className="flex mb-2">
            <div className="w-1/2">Invoice No.:</div>
            <div className="w-1/2">{invoiceInfo.invoiceno}</div>
          </div>
          <div className="flex mb-2">
            <div className="w-1/2">Invoice Date:</div>
            <div className="w-1/2">{invoiceInfo.invoicedate}</div>
          </div>
        </div>
      </div>
      <div className="flex justify-between mb-4">
        <div className="flex flex-col w-1/2">
          <div className="text-xl mb-2">Bill to:</div>
          <div>{invoiceInfo.billtoname}</div>
          <div>Address: {invoiceInfo.billtoaddr}</div>
          <div>
            State:{" "}
            {invoiceInfo.billtostatewithcode.slice(3).charAt(0) +
              invoiceInfo.billtostatewithcode.slice(3).slice(1).toLowerCase()}
          </div>
          <div>GSTIN: {invoiceInfo.billtogstin}</div>
        </div>
        <div className="flex flex-col w-1/2 mx-auto">
          <div className="text-xl mb-2">Ship to:</div>
          <div>{invoiceInfo.shiptoname}</div>
          <div className="mb-2">Address: {invoiceInfo.shiptoaddr}</div>
          <div>Vehicle Number: {invoiceInfo.shipvehicle}</div>
        </div>
      </div>
      <div className="mb-4">
        <table className="w-full border-collapse border">
          <thead>
            <tr>
              <th className="border px-0.5 w-8">Sr.</th>
              <th className="border px-0.5 w-36">Product Desc.</th>
              <th className="border px-0.5">HSN Code</th>
              <th className="border px-0.5">Qty.</th>
              <th className="border px-0.5">Unit</th>
              <th className="border px-0.5">Rate</th>
              <th className="border px-0.5">Amount</th>
              <th className="border px-0.5">GST</th>
              <th className="border px-0.5">GST Amt.</th>
              <th className="border px-0.5">Amt.</th>
            </tr>
          </thead>
          <tbody>
            {invoiceInfo.items.map((item, index) => (
              <tr key={index}>
                <td className="border px-0.5 max-w-8">{index + 1}</td>
                <td className="border px-0.5 max-w-36 break-words">
                  {item.product_name}
                </td>
                <td className="border px-0.5 max-w-20 break-words">
                  {item.product_code}
                </td>
                <td className="border px-0.5 text-right max-w-12">
                  {Number(item.quantity).toFixed(2)}
                </td>
                <td className="border px-0.5 max-w-9 break-words">
                  {item.unit}
                </td>
                <td className="border px-0.5 text-right max-w-16">
                  {Number(item.price).toFixed(2)}
                </td>
                <td className="border px-0.5 text-right max-w-20">
                  {(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="border px-0.5 text-right max-w-8">
                  {item.gst}%
                </td>
                <td className="border px-0.5 text-right max-w-16">
                  {(item.price * item.quantity * (item.gst / 100)).toFixed(2)}
                </td>
                <td className="border px-0.5 text-right max-w-16">
                  {(
                    item.price * item.quantity +
                    item.price * item.quantity * (item.gst / 100)
                  ).toFixed(2)}
                </td>
              </tr>
            ))}
            <tr>
              <td className="border-t-4" colSpan={2}>
                {invoiceInfo.items.length} Items
              </td>
              <td className="border-l-4 border-t-4" colSpan={4}>
                Total:
              </td>
              <td colSpan={1} className="text-right px-0.5 border-t-4">
                {invoiceInfo.items
                  .reduce((acc, item) => {
                    return acc + (item.price * item.quantity || 0);
                  }, 0)
                  .toFixed(2)}
              </td>
              <td colSpan={2} className="text-right px-0.5 border-t-4">
                {invoiceInfo.items
                  .reduce((acc, item) => {
                    return (
                      acc + (item.price * item.quantity * (item.gst / 100) || 0)
                    );
                  }, 0)
                  .toFixed(2)}
              </td>
              <td className="text-right px-0.5 border-t-4">
                {invoiceInfo.items
                  .reduce((acc, item) => {
                    return (
                      acc +
                      (item.price * item.quantity +
                        item.price * item.quantity * (item.gst / 100) || 0)
                    );
                  }, 0)
                  .toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex justify-between mt-4">
        <div className="flex flex-col justify-between w-1/2">
          <div className="w-full mb-2">
            <div className="mb-2 text-xl">Bank Details:</div>
            <div className="flex w-full">
              <div className="w-32">Bank Name:</div>
              <div className="w-full">{invoiceInfo.bankname}</div>
            </div>
            <div className="flex">
              <div className="w-32">Bank Branch:</div>
              <div className="w-full">{invoiceInfo.branch}</div>
            </div>
            <div className="flex">
              <div className="w-32">Accn. no.:</div>
              <div className="w-full">{invoiceInfo.bankaccn}</div>
            </div>
            <div className="flex">
              <div className="w-32">IFSC Code:</div>
              <div className="w-full">{invoiceInfo.ifsccode}</div>
            </div>
          </div>
          <div className="text-xs">
            <p>1. E & OE</p>
            <p>2. All Disputes..</p>
          </div>
        </div>
        <div className="flex flex-col border-black border-2 p-2">
          <div className="flex">
            <div className="w-28">Amount:₹</div>
            <div className="text-right w-32">
              {invoiceInfo.items
                .reduce((acc, item) => {
                  return acc + (item.price * item.quantity || 0);
                }, 0)
                .toFixed(2)}
            </div>
          </div>
          {invoiceInfo.firmstatecode ===
          Number(invoiceInfo.billtostatewithcode.substr(0, 2)) ? (
            <div>
              <div className="flex">
                <div className="w-28">SGST:₹</div>
                <div className="text-right w-32">
                  {(
                    invoiceInfo.items.reduce((acc, item) => {
                      return (
                        acc +
                        (item.price * item.quantity * (item.gst / 100) || 0)
                      );
                    }, 0) / 2
                  ).toFixed(2)}
                </div>
              </div>
              <div className="flex">
                <div className="w-28">CGST:₹</div>
                <div className="w-32 text-right">
                  {(
                    invoiceInfo.items.reduce((acc, item) => {
                      return (
                        acc +
                        (item.price * item.quantity * (item.gst / 100) || 0)
                      );
                    }, 0) / 2
                  ).toFixed(2)}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex">
                <div className="w-28">IGST:₹</div>
                <div className="text-right w-32">
                  {invoiceInfo.items
                    .reduce((acc, item) => {
                      return (
                        acc +
                        (item.price * item.quantity * (item.gst / 100) || 0)
                      );
                    }, 0)
                    .toFixed(2)}
                </div>
              </div>
            </div>
          )}
          <hr />
          <div className="flex">
            <div className="w-28">Grand Total:₹</div>
            <div className="w-32 text-right">
              {invoiceInfo.items
                .reduce((acc, item) => {
                  return (
                    acc +
                    (item.price * item.quantity +
                      item.price * item.quantity * (item.gst / 100) || 0)
                  );
                }, 0)
                .toFixed(2)}
            </div>
          </div>
          <div className="flex flex-col mt-4 w-60">
            <div className="w-28">In Words: </div>
            <div className="">
              {inWords(
                invoiceInfo.items.reduce((acc, item) => {
                  return (
                    acc +
                    (item.price * item.quantity +
                      item.price * item.quantity * (item.gst / 100) || 0)
                  );
                }, 0)
              ).slice(1)}
              {" Rupees Only"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewInvoice() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const heldData = state;
  const api=useApi()
  const [items, setItems] = useState(new Array(1).fill({}));
  const [totalItems, setTotalItems] = useState(0);
  const [receiptType, setReceiptType] = useState("Sales");
  const [roundAmt, setRoundAmt] = useState(0.0);
  const [totalDisc, setTotalDisc] = useState(0.0);
  const [totalAmt, setTotalAmt] = useState(0.0);
  const [totalFloatAmt, setTotalFloatAmt] = useState(0.0);
  const [time, setTime] = useState(new Date());
  const [custInfoDialog, setCustDialog] = useState(false);
  const [custId, setCustId] = useState("");
  const [custMobileNo, setCustMobileNo] = useState("");
  const [custName, setCustName] = useState("");
  const [custType, setCustType] = useState("");
  const [custAgeGroup, setCustAgeGroup] = useState("");
  const [receiptCounter, setReceiptCounter] = useState("");
  const [comment, setComment] = useState("");
  const [taxAmt, setTaxAmt] = useState(0);
  const [searchResults, setSearchResults] = useState([
    { name: "Kashish", id:"345" },
    { name: "Rajat", id:"456" },
    { name: "Joy", id:"678" },
    { name: "Teddy", id:"789" },
  ]);
  const [stockData, setStockData] = useState([]);
  const itemSkuRef = useRef(null);
  const rTypeRef = useRef(null);
  const [savePopUp, setSavePopUp] = useState({ show: false });
  const [opType, setOpType] = useState("new");
  const [showUnfilledPop, setShowUnfilledPop] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cashierName, setCashierName] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [searchFieldName, setSearchFieldName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [salesPersonName, setSalesPersonName] = useState("");
  const custDialogBackButtonRef = useRef(null);
  const modalWindSearchBar = useRef(null);
  const [cashierId, setCashierId] = useState(null);
  const [salePersonId, setSalesPersonId] = useState(null);
  const [cashAmount,setCashAmount]=useState(0.0);
  const [upiAmount,setUpiAmount]=useState(0.0)
  const [creditCardAmount,setCreditCardAmount]=useState(0.0)
  const [debitCardAmount,setDebitCardAmount]=useState(0.0)

  const handleAddItem = () => {
    setItems([...items, {}]);
    itemSkuRef.current.focus();
  };
  useEffect(() => {
    setTotalItems(() =>
      items
        .reduce((acc, item) => acc + (item.product_name != null), 0)
        .toString()
    );
    setTotalAmt(() =>
      parseInt(
        items.reduce(
          (acc, item) => acc + (parseFloat(item.price * item.quantity) || 0),
          0
        )
      )
    );
    setTotalFloatAmt(() =>
      items.reduce(
        (acc, item) =>
          acc + parseFloat(parseFloat(item.price) * item.quantity || 0),
        0
      )
    );

    setTotalDisc(
      parseFloat(
        items.reduce(
          (acc, item) =>
            acc + parseFloat(parseFloat(item.mrp) * item.quantity || 0),
          0
        ) -
          items.reduce(
            (acc, item) =>
              acc + parseFloat(parseFloat(item.price) * item.quantity || 0),
            0
          )
      )
    );
    setRoundAmt(
      parseInt(
        items.reduce(
          (acc, item) => acc + (parseFloat(item.price) * item.quantity || 0),
          0
        )
      ) -
        items.reduce(
          (acc, item) =>
            acc + parseFloat(parseFloat(item.price) * item.quantity || 0),
          0
        )
    );
    setTaxAmt(
      Number(
        items
          .reduce(
            (acc, item) =>
              acc +
              parseFloat(
                parseFloat(item.price) * item.quantity * (item.gst / 100) || 0
              ),
            0
          )
          .toFixed(2)
      )
    );
  }, [items]);

  const funcSetItems = async (receiptId) => {
    try {
      const o1 = await window.electron.ipcRenderer.invoke("request-data", {
        type: "receiptdataforupdate",
        value: receiptId,
      });
      if (!o1.status) {
        throw o1.error;
      }
      const o2data = o1.data.reduce((acc, item) => {
        const ob = {
          product_name: item.product_name,
          product_code: item.product_code,
          inv_id: item.inventory_id,
          mrp: item.mrp,
          price: item.selling_price,
          gst: item.gst,
          quantity: item.quantity,
          unit: item.unit,
        };
        acc.push(ob);
        return acc;
      }, []);
      setItems(o2data);
    } catch (error) {
      console.log("error here again: ", error);
    }
  };

  useEffect(() => {
    if (
      heldData.from === "held" ||
      heldData.from === "editInvoice" ||
      heldData.from === "viewInvDetails"
    ) {
      setReceiptType(heldData.row.receipt_type);
      setCustName(heldData.row.clientname);
      setCustMobileNo(heldData.row.gstin);
      setComment(heldData.row.notes);
      setCustId(heldData.row.custid);
      if (heldData.from === "held") {
        setOpType("new");
        setItems(JSON.parse(heldData.row.items));
      } else if (
        heldData.from === "editInvoice" ||
        heldData.from === "viewInvDetails"
      ) {
        setReceiptCounter(heldData.row.receipt_id);
        setOpType("update");
        funcSetItems(heldData.row.receipt_id);
      }
    }
  }, [heldData]);

  const handleRemoveItem = (e, index) => {
    const newItems = items.filter((_, idx) => idx != index);
    setItems(newItems);
  };
  const handleInputChange = (event, index) => {
    const updatedItems = [...items];
    if (event.target.name === "quantity" || event.target.name === "price") {
      updatedItems[index][event.target.name] = Number(
        event.target.value.toString().replace(/^0+/, "")
      );
      updatedItems[index][event.target.name] = updatedItems[index][
        event.target.name
      ]
        .toString()
        .replace(/^0+/, "");
    } else {
      updatedItems[index][event.target.name] = event.target.value;
    }
    setItems(updatedItems);
  };
  const productKeyDown = (event, index) => {
    event.preventDefault();
    switch (event.key) {
      case "F9": {
        if (event.target.name === "sku") {
          handleRemoveItem(event, index);
        }
        break;
      }
      case "Enter": {
        if (event.target.name === "sku") {
          setIsModalOpen(true);
        }
        break;
      }
    }
  };
  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" && index === items.length - 1) {
      handleAddItem();
    }
  };

  const handleSelectItem = async (event,item) => {
    if (searchFieldName === "cashier") {
      console.log("item: ",JSON.stringify(item))
      setCashierId(item.id);
      setCashierName(item.employee_id);
      setIsModalOpen(false);
          setSearchResults([]);
    } else if (searchFieldName === "salesPerson") {
      setSalesPersonId(item.id);
      setSalesPersonName(item.employee_id);
      setIsModalOpen(false);
          setSearchResults([]);
    } else if (searchFieldName === "skuSearch") {
      try{
        const response=await api.get(`
            http://localhost:5000/gst_percent/by-price?price=${item.mrp}  
          `)
        if(response.ok){
          const data=response.json()
          const tempItems=[...items]
          const len=tempItems.length
            tempItems[len-1].sku=item.sku,
            tempItems[len-1].stockItemId=item.stock_item_id,
            tempItems[len-1].size=item.size,
            tempItems[len-1].color=item.color,
            tempItems[len-1].mrp=item.mrp,
            tempItems[len-1].gstPercent=data.gstPercent
          console.log("tempItems: ",JSON.stringify(tempItems))
          setItems(tempItems)
          
          setIsModalOpen(false);
          setSearchResults([]);
          handleAddItem();
        }
        else{
          console.log("error fetching receipt search selected item: ",response.status)
        }
      }
      catch(error){
        console.log("error while fetching receipt search selected item: ",error)
      }
    }
  };

  function giveThisFY() {
    const thisDate = new Date();
    const month = thisDate.getMonth() + 1;
    if (month >= 4 && month <= 12) {
      return thisDate.getFullYear() + 1;
    } else {
      return thisDate.getFullYear();
    }
  }

  async function verifyReceiptCounter(data) {
    const rcYearInt = parseInt(data.substring(0, 4));
    const thisFY = giveThisFY();
    if (rcYearInt === thisFY) {
      return data;
    } else {
      try {
        const final = thisFY.toString() + "1";
        await window.electron.ipcRenderer.invoke("editinfo", {
          type: "resetreceiptcounter",
          value: final,
        });
        return final;
      } catch (err) {
        console.log("test", `Error occured in NewInvoice.jsx,${err}`);
        return null; //handle this error condition(if it occurs)
      }
    }
  }

  const getReceiptCounter = async () => {
    try {
      let row=[]
      // let row = await window.electron.ipcRenderer.invoke("request-data", {
      //   type: "receiptcounter",
      // });
      if (!row.status) {
        throw row.error;
      }
      let rc = row.data[0].count;
      rc = await verifyReceiptCounter(rc);

      // let goodtogo = await window.electron.ipcRenderer.invoke("check-data", {
      //   type: "checkreceiptcounter",
      //   value: rc,
      // });
      // while (goodtogo === false) {
      //   row = await window.electron.ipcRenderer.invoke('request-data', { type: 'receiptcounter' })
      //   rc = row[0].count
      //   newcounter = givethisfy().toString() + (parseInt(rc.slice(4)) + 1).toString()
      //   await window.electron.ipcRenderer.invoke('editinfo', {
      //     type: 'resetreceiptcounter',
      //     value: newcounter
      //   })
      //   goodtogo = await window.electron.ipcRenderer.invoke('check-data', {
      //     type: 'checkreceiptcounter',
      //     value: rc
      //   })
      // }
      if (state.from != "editinvoice" && state.from != "viewinvdetails") {
        setReceiptCounter(rc);
      }
      const stockda=[]
      // const stockda = await window.electron.ipcRenderer.invoke("request-data", {
      //   type: "productdata",
      // });
      if (!stockda.status) {
        throw stockda.error;
      }

      setStockData(stockda.data);
    } catch (error) {
      console.log("test", `Error occured in NewInvoice.jsx,${error}`);
    }
  };
  useEffect(() => {
    getReceiptCounter();
    rTypeRef.current.focus();
    const setTimeId = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(setTimeId);
  }, []);

  const handleResultListKeyPress = (event) => {
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        const nextItem = event.target.nextElementSibling;
        if (nextItem) {
          event.target.classList.remove("border-4");
          nextItem.classList.add("border-4");
          nextItem.focus();
        }
        break;
      }
      case "ArrowUp": {
                event.preventDefault();

        const prevItem = event.target.previousElementSibling;
        if (prevItem) {
          event.target.classList.remove("border-4");
          prevItem.classList.add("border-4");
          prevItem.focus();
        }
        break;
      }
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      modalWindSearchBar.current.focus();
      const handleModalWindSearchBarKeyPress = (event) => {
        if (event.key === "Escape") {
          setIsModalOpen(false); // Close modal on Esc key press
        }
      };

      document.addEventListener("keydown", handleModalWindSearchBarKeyPress);

      return () => {
        document.removeEventListener(
          "keydown",
          handleModalWindSearchBarKeyPress
        );
      };
    }
  }, [isModalOpen]);

  const handleSearchSelectItem = (event, item) => {
    if (event.key === "Enter") {
      handleSelectItem(event,item);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      handleResultListKeyPress(event);
    }
  };

  const pendingFunc = async (data) => {
    let newCounter;
    if (data === "save") {
      newCounter =
        giveThisFY().toString() +
        (parseInt(receiptCounter.toString().slice(4)) + 1).toString();
      await window.electron.ipcRenderer.invoke("editinfo", {
        type: "resetreceiptcounter",
        value: newCounter,
      });
    } else if (data === "update") {
      let row = await window.electron.ipcRenderer.invoke("request-data", {
        type: "receiptcounter",
      });
      if (!row.status) {
        throw row.error;
      }
      newCounter = row.data[0].count;
      newCounter = await verifyReceiptCounter(newCounter);
    }
    setReceiptCounter(newCounter);

    rTypeRef.current.focus();
    if (data === "update" || state.from === "held") {
      navigate("/receipt/new", { state: { from: "home" } });
    }
  };

  const saveButtonHandler = async (e, data) => {
    e.preventDefault();
    setReceiptType(receiptType.trim());
    setCustMobileNo(custMobileNo.trim());
    setCustName(custName.trim());

    const newArr = items.reduce((acc, item) => {
      if (Object.keys(item).length === 8) {
        let check = true;
        Object.keys(item).forEach((key) => {
          if (item[key] === "") {
            check = false;
          }
        });
        if (check === true) {
          acc.push(item);
        }
      }
      return acc;
    }, []);
    if (
      newArr.length === 0 ||
      receiptType === "" ||
      custMobileNo === "" ||
      custName === ""
    ) {
      setShowUnfilledPop(true);
      setTimeout(() => {
        setShowUnfilledPop(false);
      }, 3000);
      return;
    }
    const productNames = newArr.reduce(
      (acc, item) => acc + item.product_name + ", ",
      ""
    );
    if (data === "save") {
      const formdata = {
        receiptstatus: "completed",
        receipttype: receiptType,
        invoiceid: receiptCounter,
        createdtime: time.toLocaleTimeString(),
        createddate: time.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        totalitems: totalItems,
        mrptotal: totalFloatAmt,
        totaldisc: totalDisc,
        grandTotal: totalAmt,
        comments: comment,
        lastupdatedtime: time.toLocaleTimeString(),
        lastupdateddate: time.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        taxamt: taxAmt,
        custid: custId,
        productnames: productNames.substring(0, productNames.length - 2),
      };

      try {
        const output = await window.electron.ipcRenderer.invoke("editinfo", {
          value: formdata,
          type: "savereceipt",
        });
        if (output.status === false) throw output.error;

        newArr.forEach(async (item) => {
          await window.electron.ipcRenderer.invoke("editinfo", {
            value: { row: item, rid: receiptCounter },
            type: "savereceiptitems",
          });
        });
        setSavePopUp({ show: true, data: "Saved" });
        setItems(new Array(1).fill({}));

        setTimeout(() => {
          setSavePopUp({ show: false });
        }, 3000);
        printHandler();
        pendingFunc(data);
      } catch (err) {
        console.log("test", `error from here: ${err}`);
      }
    } else if (data === "update") {
      const formdata = {
        receipt_id: receiptCounter,
        receipttype: receiptType,
        lastupdatedtime: time.toLocaleTimeString(),
        lastupdateddate: time.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        totalitems: totalItems,
        mrptotal: totalFloatAmt,
        grandTotal: totalAmt,
        comments: comment,
        taxamt: taxAmt,
        custid: custId,
        productnames: productNames.substring(0, productNames.length - 2),
      };
      try {
        const o1 = await window.electron.ipcRenderer.invoke("editinfo", {
          value: receiptCounter,
          type: "deletereceiptitems",
        });
        if (!o1.status) {
          throw o1.error;
        }
        const o2 = await window.electron.ipcRenderer.invoke("editinfo", {
          value: formdata,
          type: "updatereceipt",
        });
        if (!o2.status) {
          throw o2.error;
        }
        newArr.forEach(async (item) => {
          const o3 = await window.electron.ipcRenderer.invoke("editinfo", {
            value: { row: item, rid: receiptCounter },
            type: "savereceiptitems",
          });
          if (!o3.status) {
            throw o3.error;
          }
        });
        setSavePopUp({ show: true, data: "Updated" });
        setItems(new Array(1).fill({}));

        setTimeout(() => {
          setSavePopUp({ show: false });
        }, 3000);
        printHandler();
        pendingFunc(data);
      } catch (err) {
        console.log("test", `error: ${err}`);
      }
    } else if (data === "hold") {
      const formdata = {
        receipt_status: "held",
        receipt_type: receiptType,
        // receipt_id: receipt_counter,
        createdtime: time.toLocaleTimeString(),
        createddate: time.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        items: JSON.stringify(newArr),

        comments: comment,
        custid: custId,
      };
      try {
        const output = await window.electron.ipcRenderer.invoke("editinfo", {
          value: formdata,
          type: "holdreceipt",
        });
        if (output.status === false) throw output.error;
        setReceiptType("Sales");
        setTotalItems(0);
        setTotalAmt(0);
        setTotalDisc(0);
        setTotalFloatAmt(0);
        setTaxAmt(0);
        setCustId("");
        setCustName("");
        setCustMobileNo("");
        setComment("");
        setItems(new Array(0).fill({}));
        setSavePopUp({ show: true, data: "Held" });
        setItems(new Array(1).fill({}));
        setTimeout(() => {
          setSavePopUp({ show: false });
        }, 3000);
        rTypeRef.current.focus();
        navigate("/receipt/new", { state: { from: "home" } });
      } catch (err) {
        console.log("test", `error while holding: ${err}`);
      }
    }
  };

  const printHandler = async () => {
    try {
      const result1 = await window.electron.ipcRenderer.invoke("request-data", {
        type: "firmdata",
      });
      if (!result1.status) {
        throw result1.error;
      }
      const newArr = items.reduce((acc, item) => {
        if (Object.keys(item).length != 0) {
          acc.push(item);
        }
        return acc;
      }, []);
      const result = result1.data[0];
      const invoiceInfo = {
        firmname: result.name,
        firmaddr: result.addr,
        firmstate: result.state,
        firmstatecode: result.statecode,
        firmgstin: result.gstin,
        firmemail: result.email,
        firmphoneno: result.phoneno,
        bankname: result.bankname,
        branch: result.branch,
        bankaccn: result.bankaccno,
        ifsccode: result.ifsccode,
        invoiceno: `HA/${giveThisFY().toString().slice(2) - 1}-${giveThisFY()
          .toString()
          .slice(2)}/
        ${new Date().getMonth() + 1}/${receiptCounter.slice(4)}`,
        items: newArr,
        billtoname: custName,
        billtogstin: custMobileNo,
        invoicetype: receiptType,
      };
      if (opType === "new") {
        invoiceInfo.invoicedate = time.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
      } else if (opType === "update") {
        invoiceInfo.invoicedate = state.row.createddate;
      }
      const invoiceHtml = ReactDOMServer.renderToString(
        <InvoiceData invoiceInfo={invoiceInfo} />
      );
      const originalContents = document.body.innerHTML;
      document.body.innerHTML = invoiceHtml;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload();
    } catch (error) {
      console.log(
        "test",
        `Error occured in NewInvoice.jsx while requesting firmdata, ${error.message}`
      );
    }
  };

  useEffect(() => {
    const fetchCustSuggestions = async (value) => {
      if (value.length >= 3) {
        try {
          let url = "";
          if (searchFieldName === "cashier") {
            url = `http://localhost:5000/staff/search?partial_name=${value}`;
          } else if (searchFieldName === "salesPerson") {
            url = `http://localhost:5000/staff/search?partial_name=${value}`;
          } else if (searchFieldName === "skuSearch") {
            url = `http://localhost:5000/stock_items/sku?sku=${value}`;
          }
          const response = await api.get(url);
          if (response.ok) {
            const data = await response.json();
            setSearchResults(data);
            setShowSuggestions(data.length > 0);
          } else {
            console.error(
              "Error fetching suggestions: ",
              response.status,
              "   ",
              await response.json()
            );
            setSearchResults([]);
            setShowSuggestions(false);
          }
        } catch (error) {
          console.error("Error fetching suggestions: ", error);
          setSearchResults([]);
          setShowSuggestions(false);
        }
      } else {
        setSearchResults([]);
        setShowSuggestions(false);
      }
    };
    const debouncedFetch = debounce(fetchCustSuggestions, 300);

    debouncedFetch(searchValue);
  }, [searchValue]);

  return (
    <div id="thisinvoice" className="flex items-stretch h-full ">
      <div className="flex items-stretch w-10/12 h-full">
        <div className="bg-cyan-950 m-1 p-1 w-6">
          <p
            className="p-1 mt-20 text-white font-bold"
            style={{ transform: "rotate(-90deg)" }}
          >
            MASTER
          </p>
          <p
            className="p-1 mt-10 text-white font-bold"
            style={{ transform: "rotate(-90deg)" }}
          >
            RETAIL
          </p>
        </div>
        {custInfoDialog ? (
          <div>
            <button
              disabled={state.from === "viewinvdetails"}
              onClick={() => setCustDialog(false)}
              className=" rounded p-1 m-1"
              ref={custDialogBackButtonRef}
            >
              ←Back
            </button>
            <NewCustaccn
              from={"newInvoice"}
              setCustId={(data) => {
                setCustId(data);
              }}
              setCustMobileNo={(data) => {
                setCustMobileNo(data);
              }}
              setCustName={(data) => {
                setCustName(data);
              }}
              setCustType={(data) => {
                setCustType(data);
              }}
              setCustAgeGroup={(data) => {
                setCustAgeGroup(data);
              }}
              backButtonRef={custDialogBackButtonRef}
            />
          </div>
        ) : (
          <div className="flex w-full">
            <div className="flex flex-col m-1 w-4/5 bg-cyan-50">
              <div className="flex h-1/4 items-end m-1 w-full ">
                <div className=" flex flex-col w-4/12">
                  {showUnfilledPop && (
                    <p className="bg-red-400">Some fields are not filled!</p>
                  )}
                  <div className="flex bg-cyan-200 p-1 mb-1 border-2 w-3/4">
                    <label className="mr-2 w-max text-right">
                      Receipt Type:{" "}
                    </label>
                    <select
                      disabled={state.from === "viewinvdetails"}
                      ref={rTypeRef}
                      value={receiptType}
                      className="rounded h-max border border-black"
                      onChange={(e) => {
                        setReceiptType(e.target.value);
                        console.log(
                          "test",
                          `in onchange ${e.target.value}, ${receiptType}`
                        );
                      }}
                    >
                      <option selected value="Sales">
                        Sales
                      </option>
                      <option value="Return">Return</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="bg-cyan-100 border-2 p-1 w-full ">
                    <button
                      disabled={state.from === "viewinvdetails"}
                      className="underline border border-black"
                      onClick={() => setCustDialog(true)}
                    >
                      Customer Info
                    </button>
                    <div className="flex mb-1">
                      <div className="w-1/2">Bill to Mobile No. </div>
                      <input value={custMobileNo} disabled />
                    </div>
                    <div className="flex">
                      <div className="w-1/2">Bill to Full Name: </div>
                      <input value={custName} disabled />
                    </div>
                  </div>
                </div>
                <div className="ml-1 bg-cyan-100 p-1 flex flex-col w-4/12 border-2">
                  <div className="bg-cyan-200  flex p-1 w-full">
                    <div className="w-1/2">Customer type </div>
                    <input value={custType} disabled />
                  </div>
                  <div className="bg-cyan-200  flex  p-1 w-full">
                    <div className="w-1/2">Customer Age Gr. </div>
                    <input value={custAgeGroup} disabled />
                  </div>
                  <div className="bg-cyan-200 flex p-1 w-full">
                    <div className="w-1/2">Cashier </div>
                    <div className="w-3/4 mx-auto relative z-[2]">
                      <div className="absolute top-0 left-0 w-full">
                        <input
                          className="border-2 border-cyan-100 text-sm px-1 w-full"
                          value={cashierName}
                          onChange={(e) => {
                            setCashierName(e.currentTarget.value);
                            setSearchValue(e.currentTarget.value);
                          }}
                          onFocus={() => setSearchFieldName("cashier")}
                          type="text"
                          onKeyDown={(e) => handleResultListKeyPress(e)}
                        />
                        {searchFieldName === "cashier" &&
                          showSuggestions &&
                          searchResults.map((item, index) => {
                            return (
                              <div
                                key={index}
                                className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                                onKeyDown={(e) =>
                                  handleSearchSelectItem(e, item)
                                }
                                onClick={(e) => handleSelectItem(e, item)}
                                tabIndex={0}
                              >
                                <span className="w-1/3">{item.employee_id}</span>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                  <div className="bg-cyan-200 flex p-1 w-full z-[1]">
                    <div className="w-1/2">Salesp. </div>
                    <div className="w-3/4 mx-auto relative">
                      <div className="absolute top-0 left-0 w-full">
                        <input
                          className="border-2 border-cyan-100 text-sm px-1 w-full"
                          value={salesPersonName}
                          onChange={(e) => {
                            setSalesPersonName(e.currentTarget.value);
                            setSearchValue(e.currentTarget.value);
                          }}
                          onFocus={() => setSearchFieldName("salesPerson")}
                          type="text"
                          onKeyDown={(e) => handleResultListKeyPress(e)}
                        />
                        {searchFieldName === "salesPerson" &&
                          showSuggestions &&
                          searchResults.map((item, index) => {
                            return (
                              <div
                                key={index}
                                className="w-full flex flex-row justify-start px-1 pt-1 bg-white text-sm z-[2]"
                                onKeyDown={(e) =>
                                  handleSearchSelectItem(e, item)
                                }
                                onClick={(e) => handleSelectItem(e, item)}
                                tabIndex={0}
                              >
                                <span className="w-full">{item.employee_id}</span>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ml-1 flex flex-col w-3/12 text-sm">
                  <div className="bg-cyan-100 grid grid-rows-2 p-1 mx-1 mt-1 border-2 w-11/12 max-h-44">
                    <div>Document Info</div>
                    {opType != "update" && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Time: </div>
                        <div>{time.toLocaleTimeString()}</div>
                      </div>
                    )}
                    {opType != "update" && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Date: </div>
                        <div>
                          {time.toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                    )}
                    {opType === "update" && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Time Cr.: </div>
                        <div>{state.row.createdtime}</div>
                      </div>
                    )}
                    {opType === "update" && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Date Cr.: </div>
                        <div>{state.row.createddate}</div>
                      </div>
                    )}
                    {opType === "update" && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Inv. No.: </div>
                        <div>
                          HA/{giveThisFY().toString().slice(2) - 1}-
                          {giveThisFY().toString().slice(2)}/
                          {new Date().getMonth() + 1}/
                          {state.row.receipt_id.slice(4)}
                        </div>
                      </div>
                    )}
                    {(state.from === "home" || state.from === "held") && (
                      <div className="flex">
                        <div className="pr-2 w-1/3 text-right">Inv. No.: </div>
                        <div>
                          HA/{giveThisFY().toString().slice(2) - 1}-
                          {giveThisFY().toString().slice(2)}/
                          {new Date().getMonth() + 1}/{receiptCounter.slice(4)}
                        </div>
                      </div>
                    )}
                    {state.from != "viewinvdetails" && (
                      <div className="flex">
                        <div className="pr-2 w-1/4 text-right">Store: </div>
                        <div>Sector 16, Chandigarh</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="mx-1 mb-0 mt-2 pb-0 max-w-4xl max-h-12 text-sm">
                <div className="flex bg-cyan-600 w-full space-x-0.5">
                  <div className="border border-black text-white px-1 w-2/12">
                    SKU
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Size
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Color
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Qty.
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    MRP ₹
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Price ₹
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Amt. ₹
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    Disc.%
                  </div>
                  <div className="border border-black text-white px-1 w-1/12">
                    GST %
                  </div>
                </div>
              </div>
              <div className=" bg-white mb-1 mx-1 max-h-36 max-w-4xl overflow-y-auto w-full overflow-x-auto text-sm">
                <table className="flex flex-col overflow-x-auto w-full">
                  <tbody className="flex flex-col w-full">
                    {items.map((item, index) => {
                      return (
                        <tr
                          className="flex space-x-0.5 overflow-x-auto w-full "
                          key={index}
                        >
                          <td className=" w-2/12 ">
                            <input
                              type="hidden"
                              value={item.stock_item_id}
                              onChange={(e) => handleInputChange(e, index)}
                            />
                            <input
                              disabled={state.from === "viewinvdetails"}
                              className="w-full border border-black px-1 text-sm"
                              ref={itemSkuRef}
                              readOnly
                              type="text"
                              name="sku"
                              value={item.sku}
                              onChange={(e) => handleInputChange(e, index)}
                              onKeyDown={(e) => productKeyDown(e, index)}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              disabled
                              className="w-full border border-black px-1 text-sm text-right"
                              type="text"
                              name="size"
                              value={item.size}
                              // onChange={(e) => handleInputChange(e, index)}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              className="w-full border border-black px-1 text-sm text-right"
                              disabled
                              type="text"
                              name="color"
                              value={item.color}
                            />
                          </td>
                          <td className="flex w-1/12">
                            <input
                              disabled={state.from === "viewinvdetails"}
                              className="w-full border border-black px-1 text-sm text-right"
                              tabIndex={0}
                              type="number"
                              name="quantity"
                              value={item.quantity}
                              // onChange={(e) => handleInputChange(e, index)}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              className="w-full border border-black px-1 text-sm text-right"
                              disabled
                              type="number"
                              name="mrp"
                              value={item.mrp}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              disabled={state.from === "viewinvdetails"}
                              className="w-full border border-black px-1 text-sm text-right"
                              type="number"
                              name="price"
                              value={item.price}
                              // onChange={(e) => handleInputChange(e, index)}
                              onKeyDown={(e) => handleKeyDown(e, index)}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              className="w-full border border-black px-1 text-sm text-right"
                              disabled
                              type="number"
                              name="amount"
                              value={(item.price * item.quantity)?.toFixed(2)}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              className="w-full border border-black px-1 text-sm text-right"
                              disabled
                              type="number"
                              name="discountPercent"
                              value={Math.ceil(
                                ((item.mrp - item.price) * 100) / item.mrp
                              )}
                            />
                          </td>
                          <td className="w-1/12">
                            <input
                              className="w-full border border-black px-1 text-sm text-right"
                              disabled
                              type="number"
                              name="gstPercent"
                              value={item.gstPercent}
                            />
                          </td>
                          {state.from != "viewinvdetails" && (
                            <td className="w-1/12">
                              <button
                                className="button w-full"
                                tabIndex={-1}
                                onClick={(e) => handleRemoveItem(e, index)}
                              >
                                Remove
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                  {state.from != "viewinvdetails" && (
                    <tfoot>
                      <tr>
                        <td>
                          <button onClick={handleAddItem}>Add Item</button>
                        </td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
              {isModalOpen && state.from != "viewinvdetails" ? (
                <div className="h-20 w-3/4">
                  <table className="flex flex-col w-full">
                    <tbody className="flex flex-col w-auto" tabIndex={0}>
                      <input
                        tabIndex={-1}
                        ref={modalWindSearchBar}
                        className="border-4"
                        type="text"
                        onChange={(e) => {
                          setSearchValue(e.currentTarget.value);
                        }}
                        onKeyDown={handleResultListKeyPress}
                        onFocus={() => setSearchFieldName("skuSearch")}
                      />
                      {searchFieldName === "skuSearch" &&
                        showSuggestions &&
                        searchResults.map((item) => {
                          return (
                            <tr
                              tabIndex={0}
                              key={item.id}
                              className="flex w-auto"
                              onClick={(e) => handleSelectItem(e,item)}
                              onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            >
                              <td className="border-2 p-1 w-full">
                                {item.sku}
                              </td>
                              <td className="border-2 p-1 w-full">
                                {item.size}
                              </td>
                              <td className="border-2 p-1 w-full">
                                {item.color}
                              </td>
                              <td className="border-2 p-1 w-full">
                                {item.product_name}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="flex items-end max-h-48 overflow-y-auto  text-sm max-w-4xl">
                  <div className="bg-cyan-400 p-1 m-1 border-2 w-3/12">
                    <p>Tender</p>
                    <div className="grid grid-rows-5 grid-flow-col">
                      <div className="pr-2 w-28 text-right mb-1">Cash: ₹</div>
                      <div className="pr-2 w-28 text-right mb-1">UPI: ₹</div>
                      <div className="pr-2 w-28 text-right mb-1">
                        Credit Card: ₹
                      </div>
                      <div className="pr-2 w-28 text-right mb-1">
                        Debit Card: ₹
                      </div>
                      <div className="pr-2 w-28 text-right">Other: ₹</div>
                      <input hidden />
                      <input
                        value={cashAmount}
                        onChange={(e) => setCashAmount(e.target.value)}
                        type="number"
                        className="text-right w-20 border mb-1"
                      />
                      <input
                        value={upiAmount}
                        onChange={(e) => setUpiAmount(e.target.value)}
                        type="number"
                        className="text-right w-20 mb-1"
                      />
                      <input
                        value={creditCardAmount}
                        onChange={(e) => setCreditCardAmount(e.target.value)}
                        type="number"
                        className="text-right w-20 mb-1"
                      />
                      <input
                        value={debitCardAmount}
                        onChange={(e) => setDebitCardAmount(e.target.value)}
                        type="number"
                        className="text-right w-20 mb-1"
                      />
                      <input
                        disabled
                        value={totalAmt-(cashAmount+upiAmount+creditCardAmount+debitCardAmount)}
              
                        type="number"
                        className="text-right w-20"
                      />
                    </div>

                    <hr />
                    <div className="flex">
                      <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                      <div className="text-right w-20">
                        {totalAmt.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <div className="flex flex-col items-start bg-cyan-200 p-1 m-1 border-2 w-1/2">
                      <p>Comments</p>
                      <textarea
                        disabled={state.from === "viewinvdetails"}
                        className="p-1 mt-1 w-full max-h-14 min-h-14 overflow-y-auto"
                        placeholder="Type Comment here.."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      />
                    </div>
                  </div>
                  {state.from === "viewinvdetails" && (
                    <div className="flex justify-end w-1/2">
                      <button
                        onClick={() => printHandler()}
                        className="bg-cyan-800 text-white font-medium border-2 m-1 p-1 rounded"
                      >
                        Print
                      </button>
                      {/* <button>See Invoice</button> */}
                    </div>
                  )}

                  {state.from != "viewinvdetails" &&
                    (state.from === "home" || state.from === "held" ? (
                      <div className="flex justify-end w-1/2">
                        <button
                          onClick={(e) => saveButtonHandler(e, "save")}
                          className="bg-cyan-800 text-white font-medium border-2 m-1 p-1 rounded"
                        >
                          Save
                        </button>
                        <button
                          onClick={(e) => saveButtonHandler(e, "hold")}
                          className="bg-cyan-800 text-white font-medium border-2 m-1 p-1 rounded"
                        >
                          Hold
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-end w-1/2">
                        <button
                          onClick={(e) => saveButtonHandler(e, "update")}
                          className="bg-cyan-800 text-white font-medium border-2 m-1 p-1 rounded"
                        >
                          Update
                        </button>
                      </div>
                    ))}
                </div>
              )}
              {savePopUp.show && <p>Invoice {savePopUp.data} Successfully ☑</p>}
            </div>
            <div className="flex flex-col my-1 mr-1 bg-cyan-50 w-1/5">
              <div className="flex flex-col items-end bg-cyan-200 p-1 mx-1 mt-1 border-2 w-11/12">
                <div className="flex pr-2">total+Round: </div>
                <div className="text-4xl">{(totalAmt + taxAmt).toFixed(2)}</div>
              </div>

              <div className="flex w-full  mx-1 mt-1">
                <div className="flex flex-col items-end bg-cyan-200  p-1 w-4/6 border-2">
                  <div className="flex pr-2">total disc.: </div>
                  <div className="text-4xl">{totalDisc.toFixed(2)}</div>
                </div>
                <div className="flex flex-col bg-cyan-200 w-1/5 ml-1 p-1 border-2">
                  <div className="flex pr-1">no. of items: </div>
                  <div>{totalItems}</div>
                </div>
              </div>
              <div className="bg-cyan-400 p-2 m-2 border-2 ">
                <b>Totals</b>
                <div className="flex">
                  <div className="pr-2 w-28 text-right">MRP Total: ₹</div>
                  {/* <div className="text-right w-20"> {totalmrp.toFixed(2)}</div> */}
                </div>
                <div className="flex">
                  <div className="pr-2 w-28 text-right">Total Disc.: ₹</div>
                  <div className="text-right w-20"> {totalDisc.toFixed(2)}</div>
                </div>
                <hr />
                <div className="flex">
                  <div className="pr-2 w-28 text-right">Total Amt.: ₹</div>
                  <div className="text-right w-20">
                    {" "}
                    {totalFloatAmt.toFixed(2)}
                  </div>
                </div>
                <div className="flex">
                  <div className="pr-2 w-28 text-right">Round amt.: ₹</div>
                  <div className="text-right w-20">{roundAmt.toFixed(2)}</div>
                </div>
                <hr />
                <div className="flex">
                  <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                  <div className="text-right w-20"> {totalAmt.toFixed(2)}</div>
                </div>
              </div>
              {/* <div className="flex flex-col bg-cyan-400 mx-1 p-1 mt-1 border-2 w-11/12"> */}
              {/* <b className="p-1">Totals</b>
                <div className="flex mt-1">
                  <div className="pr-2 w-28 text-right">Price: ₹</div>
                  <div className="text-right w-24">
                    {totalfloatamt.toFixed(2)}
                  </div>
                </div>
                <div className="flex mt-1">
                  <div className="pr-2 w-28 text-right">GST: ₹</div>
                  <div className="text-right w-24"> {taxamt.toFixed(2)}</div>
                </div>
                <hr />
                <div className="flex mt-1">
                  <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                  <div className="text-right w-24">
                    {" "}
                    {(totalfloatamt + taxamt).toFixed(2)}
                  </div>
                </div> */}
              {/* <div className="flex mt-1">
                  <div className="pr-2 w-28 text-right">Round amt.: ₹</div>
                  <div className="text-right w-24">{roundamt.toFixed(2)}</div>
                </div> */}
              {/* <hr />
                <div className="flex mt-1">
                  <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                  <div className="text-right w-24"> {(totalamt).toFixed(2)}</div>
                </div> */}
              {/* </div> */}
            </div>
          </div>
        )}
      </div>
      <div className="bg-cyan-800 w-2/12 flex flex-col h-full">
        {state.from != "viewinvdetails" && (
          <button
            onClick={() => setCustDialog(true)}
            className="bg-cyan-400 m-1 p-1 rounded"
          >
            Cust info
          </button>
        )}
      </div>
    </div>
  );
}

export default NewInvoice;
