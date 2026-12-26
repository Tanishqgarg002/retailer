// import InvoiceItemsTable from "./InvoiceItemsTable"
// import '../assets/NewInvoice.css'
import { useContext, useEffect, useRef, useState } from 'react'
import NewCustaccn from './EditaddCustaccn'
// import { loginstatecontext } from './LoginStateProvider'
// import { comment } from '../../../../node_modules/postcss/lib/postcss'

// import ProductSearchModal from './ProductSearchModal'

function NewInvoice() {
  // const { setpreviouspagepath } = useContext(loginstatecontext)
  // const [formdata, setformdata] = useState({
  //   firstname: '',
  //   lastname: '',
  //   mobileno: '',
  //   gender: 'Male',
  //   agegroup: '0-16',
  //   dob: '',
  //   anniversary: '',
  //   emailid: '',
  //   custtype: 'Retail',
  //   region: ''
  // })

  // const handlechange = (event) => {
  //   let newvalue
  //   if (event.target.type === 'text') {
  //     const value1 = event.target.value.trim().toLowerCase()
  //     newvalue = value1.charAt(0).toUpperCase() + value1.slice(1)
  //   } else {
  //     newvalue = event.target.value
  //   }
  //   if (event.target.id === 'mobileno' && newvalue.length == 10) {
  //     console.log('check_mobileno', newvalue)
  //   }
  //   if (event.target.id === 'dob' || event.target.id === 'anniversary') {
  //     newvalue = new Date(newvalue)
  //     newvalue = `${newvalue.getDate()}-${newvalue.getMonth() + 1}-${newvalue.getFullYear()}`
  //   }
  //   setformdata({ ...formdata, [event.target.id]: newvalue })
  // }
  // const custinfohandler = (event) => {
  //   event.preventDefault()
  //   const formdatacopy=formdata
  //   setformdata({
  //     firstname: '',
  //     lastname: '',
  //     mobileno: '',
  //     gender: 'Male',
  //     agegroup: '0-16',
  //     dob: '',
  //     anniversary: '',
  //     emailid: '',
  //     custtype: 'Retail',
  //     region: ''
  //   })
  //   console.log('newcustaccn', formdatacopy)
  // }

  const [items, setItems] = useState(new Array(1).fill({})) // Initialize with empty array or provided data
  const [totalitems, settotalitems] = useState(0)
  const [totalqty, settotalqty] = useState(0)
  const [roundamt, setroundamt] = useState(0)
  const [totalmrp, settotalmrp] = useState(0)
  const [totaldisc, settotaldisc] = useState(0)
  const [totalamt, settotalamt] = useState(0)
  const [totalfloatamt, settotalfloatamt] = useState(0)
  const [time, settime] = useState(new Date())
  const [cashierVal, setcashierVal] = useState('')
  const [associateVal, setassociateVal] = useState('Counter1')
  const [cashamt, setcashamt] = useState()
  const [upiamt, setupiamt] = useState()
  const [creditcardamt, setcreditcardamt] = useState()
  const [debitcardamt, setdebitcardamt] = useState()
  const [otheramt, setotheramt] = useState()
  const [custinfodialog, setcustdialog] = useState(false)
  const [custid, setcustid] = useState('')
  const [custphno, setcustphno] = useState('')
  const [custfullname, setcustfullname] = useState('')
  const [custtype, setcusttype] = useState('')
  const [custagegroup, setcustagegroup] = useState('')
  const [receipt_counter, setreceiptcounter] = useState(0)
  const [comment, setcomment] = useState('')
  const [taxamt, settaxamt] = useState(0) //implement this...................................

  const setcustid1 = (data) => {
    setcustid(data)
  }
  const setcustphno1 = (data) => {
    setcustphno(data)
  }
  const setcusttype1 = (data) => {
    setcusttype(data)
  }
  const setcustfullname1 = (data) => {
    setcustfullname(data)
  }
  const setcustagegroup1 = (data) => {
    setcustagegroup(data)
  }

  // const today = new Date()
  // const updatetime=()=>{
  //   settime(today.toLocaleTimeString())
  // }
  const handleAddItem = () => {
    setItems([
      ...items,
      {
        /* new item object */
      }
    ])
    productCellRef.current.focus()
  }

  const handleRemoveItem = (index) => {
    // if(items.length>1){
    setItems([...items.slice(0, index), ...items.slice(index + 1)])
    // }
  }
  useEffect(() => {
    // setInterval(updatetime, 1000);
    settotalitems(() => items.reduce((acc, item) => acc + (item.product != null), 0))

    settotalqty(() => items.reduce((acc, item) => acc + parseInt(item.quantity || 0), 0))
    settotalamt(() =>
      items.reduce((acc, item) => acc + parseInt(parseFloat(item.price) * item.quantity || 0), 0)
    )
    settotalfloatamt(() =>
      items.reduce((acc, item) => acc + parseFloat(parseFloat(item.price) * item.quantity || 0), 0)
    )
    settotalmrp(() =>
      items.reduce((acc, item) => acc + parseFloat(parseFloat(item.mrp) * item.quantity || 0), 0)
    )
    settotaldisc(
      parseFloat(
        items.reduce(
          (acc, item) => acc + parseFloat(parseFloat(item.mrp) * item.quantity || 0),
          0
        ) -
          items.reduce(
            (acc, item) => acc + parseFloat(parseFloat(item.price) * item.quantity || 0),
            0
          )
      )
    )
    setroundamt(
      items.reduce((acc, item) => acc + parseInt(parseFloat(item.price) * item.quantity || 0), 0) -
        items.reduce(
          (acc, item) => acc + parseFloat(parseFloat(item.price) * item.quantity || 0),
          0
        )
    )
    console.log(
      'test',
      `total amount is: ${totalamt}, total float amt is: ${totalfloatamt}, round amt is: ${roundamt}`
    )
  }, [items])
  // let receipt_counter = 0
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRowIndex, setselectedRowIndex] = useState(0)
  const handleInputChange = (event, index) => {
    const updatedItems = [...items]
    updatedItems[index][event.target.name] = event.target.value
    setItems(updatedItems)
  }
  const productkeydown = (event, index) => {
    switch (event.key) {
      case 'Enter': {
        if (event.target.name === 'product') {
          setselectedRowIndex(index)
          setIsModalOpen(true)
          document.getElementById('searchterminput').focus()
        }
        break
      }
      case 'ArrowLeft': {
        if (event.target.previousElementSibling) {
          console.log('test', 'listening receipt table events left')

          event.target.previousElementSibling.focus()
        }
        break
      }
      case 'ArrowRight': {
        if (event.target.nextElementSibling) {
          console.log('test', 'listening receipt table events right')

          event.target.nextElementSibling.focus()
        }
        break
      }
    }
    // event.preventDefault()
  }
  const handlekeydown = (event, index) => {
    if (event.key === 'Enter' && index === items.length - 1) {
      handleAddItem()
    }
  }

  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [stockdata, setstockdata] = useState([])
  const productCellRef = useRef(null)

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    const regex = new RegExp(`^${searchTerm.toLowerCase()}.`)
    const filteredData = stockdata.filter((row) => {
      const articleName = row.article_name.toLowerCase() // Get article_name in lowercase
      return regex.test(articleName) // Test the pattern against the lowercase article name
    })
    setSearchResults(filteredData)
    console.log('test', 'from NewInvoice.jsx ' + JSON.stringify(searchTerm))
    console.log('test', 'from NewInvoice.jsx ' + JSON.stringify(searchResults))
  }
  const handleSelectItem = (item, index = selectedRowIndex) => {
    items[index].product = item.article_name
    items[index].mrp = item.price
    items[index].quantity = 1
    items[index].inv_id=item.inventory_id

    setIsModalOpen(false)
    setSearchTerm('')
    setSearchResults([])
    handleAddItem()
  }
  const stockd = async () => {
    try {
      const rc = await window.electron.ipcRenderer.invoke('get-receipt-counter')
      console.log('test', 'from NewInvoice.jsx ' + JSON.stringify(rc))
      // console.log('test',`printing items array: ${JSON.stringify(items)}`)

      setreceiptcounter(rc.count)
      const stockda = await window.electron.ipcRenderer.invoke('get-stock-data')
      console.log('test', 'from NewInvoice.jsx ' + JSON.stringify(stockda))

      setstockdata(stockda)
    } catch (error) {
      console.log('test', `Error occured in NewInvoice.jsx,${error}`)
    }
  }
  useEffect(() => {
    // setpreviouspagepath('/receipt')
    // setNewCustOpened(false)
  }, [custinfodialog])
  useEffect(() => {
    stockd()
    if (productCellRef.current) {
      productCellRef.current.focus()
    }
    const settimeid = setInterval(() => {
      settime(new Date())
    }, 1000)
    return () => clearInterval(settimeid)
  }, [])

  const handleResultListKeyPress = (event) => {
    // event.preventDefault()
    console.log('test', 'In new Invoice.jsx, event listening')

    // const resultList = document.getElementById('firstResultItem')
    // const selectedItem = resultList.querySelector('.border-4')
    switch (event.key) {
      case 'ArrowDown': {
        console.log('test', 'In new Invoice.jsx, arrowdown event listening')
        // if (selectedItem) {
        const nextItem = event.target.nextElementSibling
        if (nextItem) {
          event.target.classList.remove('border-4')
          nextItem.classList.add('border-4')
          nextItem.focus()
        }
        // }
        // else {
        //   const firstItem = resultList.firstChild
        //   if (firstItem) {
        //     firstItem.classList.add('border-4')
        //     firstItem.focus()
        //   }
        // }
        break
      }
      case 'ArrowUp': {
        console.log('test', 'In new Invoice.jsx, arrowup event listening')

        // if (selectedItem) {
        const prevItem = event.target.previousElementSibling
        if (prevItem) {
          event.target.classList.remove('border-4')
          prevItem.classList.add('border-4')
          prevItem.focus()
        }
        // }
        break
      }
    }
    // event.preventDefault()
  }
  const ModalWindSearchBar = useRef(null)
  // const firstResultItemref=useRef(null)
  // const firstResultItemhandler=(event)=>{
  //   if(event.key==='Enter'){
  //     firstResultItemref.current.focus()
  //   }
  // }
  useEffect(() => {
    if (isModalOpen) {
      ModalWindSearchBar.current.focus()
      const handleModalWindSearchBarKeyPress = (event) => {
        if (event.key === 'Escape') {
          setIsModalOpen(false) // Close modal on Esc key press
        }
      }

      document.addEventListener('keydown', handleModalWindSearchBarKeyPress)
      // const resultList = document.getElementById('firstResultItem')
      console.log('test', 'In new Invoice.jsx, in ResultList useEffect before')
      // resultList.addEventListener('keydown', handleResultListKeyPress)
      console.log('test', 'In new Invoice.jsx, in ResultList useEffect after')

      return () => {
        document.removeEventListener('keydown', handleModalWindSearchBarKeyPress)
        // resultList.removeEventListener('keydown', handleResultListKeyPress)
      }
    }
  }, [isModalOpen])

  // useEffect(() => {
  //   if (isModalOpen) {
  //     console.log('test', 'In new Invoice.jsx, in ResultList useEffect')

  // const resultList = document.getElementById('ResultList')
  // console.log('test', 'In new Invoice.jsx, in ResultList useEffect')

  // resultList.addEventListener('keydown', handleResultListKeyPress)
  //     return () => resultList.removeEventListener('keydown', handleResultListKeyPress)
  //   }
  // }, [isModalOpen])

  const handleSearchSelectItem = (event, item) => {
    if (event.key === 'Enter') {
      console.log('test', 'sending event listening signal from here')
      handleSelectItem(item)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      handleResultListKeyPress(event)
    }
  }

  const tenderkeydhandler = (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      handleResultListKeyPress(e)
    }
  }

  const custbuthandler = () => {
    setcustdialog(true)
  }

  const savebtnhandler = async (e, data) => {
    e.preventDefault()
    if (items.length === 0) {
      return
    }
    if (data === 'save') {
      const formdata = {
        receiptstatus: 'completed',
        invoiceid: receipt_counter,
        createdtime: time.tolocaletimestring,
        createddate: time.toLocaleDateString,
        cashier: cashierVal,
        associate: associateVal,
        items: items,
        tendercash: cashamt,
        tenderupi: upiamt,
        tendercc: creditcardamt,
        tenderdc: debitcardamt,
        tenderother: otheramt,
        totalqty: totalqty,
        totalitems: totalitems,
        mrptotal: totalfloatamt,
        totaldisc: totaldisc,
        roundamt: roundamt,
        grandTotal: totalamt,
        comments: comment,
        custphno: custphno,
        custname: custfullname,
        lastupdatedtime: time.tolocaletimestring,
        lastupdateddate: time.tolocaleDatestring,
        taxamt: taxamt,
        custid: custid
      }
      try {
        console.log('save-receipt', { formdata: formdata, type: 'save' })
      } catch (err) {
        console.log('test', `error: ${err}`)
      }
    } else if (data === 'update') {
      const formdata = {
        invoiceid: receipt_counter,
        cashier: cashierVal,
        associate: associateVal,
        items: items,
        tendercash: cashamt,
        tenderupi: upiamt,
        tendercc: creditcardamt,
        tenderdc: debitcardamt,
        tenderother: otheramt,
        totalqty: totalqty,
        totalitems: totalitems,
        mrptotal: totalfloatamt,
        totaldisc: totaldisc,
        roundamt: roundamt,
        grandTotal: totalamt,
        comments: comment,
        custphno: custphno,
        custname: custfullname,
        lastupdatedtime: time.tolocaletimestring,
        lastupdateddate: time.tolocaleDatestring,
        taxamt: taxamt,
        custid: custid
      }
      try {
        console.log('save-receipt', { formdata: formdata, type: 'update' })
      } catch (err) {
        console.log('test', `error: ${err}`)
      }
    } else if (data === 'hold') {
      const formdata = {
        receiptstatus: 'held',
        createdtime: time.tolocaletimestring,
        createddate: time.toLocaleDateString,
        invoiceid: receipt_counter,
        cashier: cashierVal,
        associate: associateVal,
        items: items,
        tendercash: cashamt,
        tenderupi: upiamt,
        tendercc: creditcardamt,
        tenderdc: debitcardamt,
        tenderother: otheramt,
        totalqty: totalqty,
        totalitems: totalitems,
        mrptotal: totalfloatamt,
        totaldisc: totaldisc,
        roundamt: roundamt,
        grandTotal: totalamt,
        comments: comment,
        custphno: custphno,
        custname: custfullname,
        lastupdatedtime: time.tolocaletimestring,
        lastupdateddate: time.tolocaleDatestring,
        taxamt: taxamt,
        custid: custid
      }
      try {
        console.log('save-receipt', { formdata: formdata, type: 'hold' })
      } catch (err) {
        console.log('test', `error: ${err}`)
      }
    }
  }

  return (
    <div style={{ height: '100%' }} className="flex flex-row flex-1 h-8/12">
      <div style={{ height: '100%' }} className="flex flex-col w-10/12">
        <div className="bg-pink-400 m-1 p-2 flex justify-between">
          <p>NEW</p>
          <p>RECEIPTS</p>
        </div>
        <div className="flex flex-row flex-1 overflow-y-auto">
          <div className="bg-pink-400 m-1 p-1">
            <p className="p-1 mt-20" style={{ transform: 'rotate(-90deg)' }}>
              PLAZA
            </p>
            <p className="p-1 mt-10" style={{ transform: 'rotate(-90deg)' }}>
              SHOE
            </p>
          </div>
          {custinfodialog ? (
            <div>
              <button onClick={() => setcustdialog(false)} className="bg-blue-100 rounded p-1 m-1">
                ←Back
              </button>
              <NewCustaccn
                data={'gotoreceipt'}
                setcustid={setcustid1}
                setcustphno={setcustphno1}
                setcustfullname={setcustfullname1}
                setcusttype={setcusttype1}
                setcustagegroup={setcustagegroup1}
              />
            </div>
          ) : (
            <div className="flex  w-full flex-1 overflow-y-auto">
              <div className="p-3 flex flex-col w-9/12  bg-pink-100 ">
                <div className="flex flex-row h-1/4">
                  <div className="flex flex-col ">
                    <div className="flex flex-row">
                      <div className="bg-yellow-100 p-2 m-2 border-2 flex flex-col">
                        <p>customer info</p>
                        <div className="flex flex-row">
                          <div>Bill to Cust # </div>
                          <div> {custphno}</div>
                        </div>
                        <div className="flex flex-row">
                          <div>Bill to Full Name: </div>
                          <div> {custfullname}</div>
                        </div>
                      </div>
                      <div className="bg-yellow-200 p-2 m-2 border-2 flex flex-col">
                        <div className="flex flex-row">
                          <div>Bill to Cust Type: </div>
                          <div> {custtype}</div>
                        </div>
                        <div className="flex flex-row">
                          <div>Bill to Age Group: </div>
                          <div> {custagegroup}</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex">
                      <div className="flex flex-row m-2 p-1 bg-yellow-100 border-2 ">
                        <div>Cashier: </div>
                        <input
                          type="text"
                          value={cashierVal}
                          onChange={(e) => setcashierVal(e.target.value)}
                        />
                      </div>
                      <div className="flex flex-row m-2 p-1 bg-yellow-100 border-2 ">
                        <div>Associate: </div>
                        <input
                          type="text"
                          value={associateVal}
                          onChange={(e) => setassociateVal(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-100 grid grid-rows-2 p-2 m-2 border-2">
                    <div>Document Info</div>
                    <div className="flex">
                      <div className="pr-2 w-20 text-right">Time: </div>
                      <div>{time.toLocaleTimeString()}</div>
                    </div>
                    <div className="flex">
                      <div className="pr-2 w-20 text-right">Date: </div>
                      <div>{time.toLocaleDateString()}</div>
                    </div>
                    <div className="flex">
                      <div className="pr-2 w-20 text-right">Inv. No.: </div>
                      <div>{receipt_counter}</div>
                    </div>
                    <div className="flex">
                      <div className="pr-2 w-20 text-right">Store: </div>
                      <div>Sadar Bazar, Sirsa</div>
                    </div>
                  </div>
                </div>
                <div className="bg-yellow-200  p-2 m-2 border-2 max-h-56 overflow-y-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Size(UK)</th>
                        <th>Quantity</th>
                        <th>MRP ₹</th>
                        <th>Price ₹</th>
                        <th>Disc. ₹</th>
                        <th>Disc. %</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => {
                        return (
                          <tr key={index}>
                            <td>
                              <input
                                type="hidden"
                                value={item.inv_id}
                                onChange={(e) => handleInputChange(e, index)}
                              />
                              <input
                                ref={productCellRef}
                                readOnly
                                type="text"
                                name="product"
                                value={item.product}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => productkeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                tabIndex={0}
                                readOnly
                                type="text"
                                name="size_uk"
                                value={item.size_uk}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => productkeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                tabIndex={0}
                                type="number"
                                name="quantity"
                                value={item.quantity}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => productkeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                readOnly
                                type="number"
                                name="mrp"
                                value={item.mrp}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => handlekeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                name="price"
                                value={item.price}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => handlekeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                readOnly
                                type="number"
                                name="discount"
                                value={(item.mrp - item.price).toFixed(2)}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => handlekeydown(e, index)}
                              />
                            </td>
                            <td>
                              <input
                                readOnly
                                type="number"
                                name="discountpercent"
                                value={Math.ceil(((item.mrp - item.price) * 100) / item.mrp)}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => handlekeydown(e, index)}
                              />
                            </td>
                            <td>
                              <button tabIndex={-1} onClick={() => handleRemoveItem(index)}>
                                Remove
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan="3"></td>
                        <td>
                          <button onClick={handleAddItem}>Add Item</button>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {isModalOpen ? (
                  <div className="h-16 w-auto">
                    <table>
                      <tbody tabIndex={0}>
                        <input
                          tabIndex={-1}
                          ref={ModalWindSearchBar}
                          className="border-4"
                          type="text"
                          value={searchTerm}
                          onChange={handleSearchChange}
                          onKeyDown={handleResultListKeyPress}
                        />
                        {searchResults.map((item) => {
                          return (
                            <tr
                              tabIndex={0}
                              className=""
                              key={item.id}
                              // onSelect={handleSelectItem(item)}
                              onClick={() => handleSelectItem(item)}
                              onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            >
                              {/* <input type="hidden" /> */}
                              <td>{item.article_name}</td>
                              <td>{item.size_uk}</td>
                              <td>{item.price}</td>
                              <td>{item.colour}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="flex flex-row h-2/5">
                    <div className="bg-yellow-400  p-2 m-2 border-2 w-3/12">
                      <p>Tender</p>
                      <div className="grid grid-rows-5 grid-flow-col">
                        <div className="pr-2 w-28 text-right">Cash: ₹</div>
                        <div className="pr-2 w-28 text-right">UPI: ₹</div>
                        <div className="pr-2 w-28 text-right">Credit Card: ₹</div>
                        <div className="pr-2 w-28 text-right">Debit Card: ₹</div>
                        <div className="pr-2 w-28 text-right">Other: ₹</div>
                        <input hidden />
                        <input
                          onKeyDown={tenderkeydhandler}
                          value={cashamt}
                          onChange={(e) => setcashamt(e.target.value)}
                          type="number"
                          className="text-right w-20"
                        />
                        <input
                          onKeyDown={tenderkeydhandler}
                          value={upiamt}
                          onChange={(e) => setupiamt(e.target.value)}
                          type="number"
                          className="text-right w-20"
                        />
                        <input
                          onKeyDown={tenderkeydhandler}
                          value={creditcardamt}
                          onChange={(e) => setcreditcardamt(e.target.value)}
                          type="number"
                          className="text-right w-20"
                        />
                        <input
                          onKeyDown={tenderkeydhandler}
                          value={debitcardamt}
                          onChange={(e) => setdebitcardamt(e.target.value)}
                          type="number"
                          className="text-right w-20"
                        />
                        <input
                          onKeyDown={tenderkeydhandler}
                          value={otheramt}
                          onChange={(e) => setotheramt(e.target.value)}
                          type="number"
                          className="text-right w-20"
                        />
                      </div>

                      <hr />
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                        <div className="text-right w-20"> {totalamt.toFixed(2)}</div>
                      </div>
                    </div>

                    <div className="flex flex-col w-4/12">
                      <div className="flex flex-row">
                        <div className="flex flex-col bg-yellow-200  p-2 m-2 border-2">
                          <div className="flex pr-2">total+Round: </div>
                          <div className="text-4xl">{totalamt}</div>
                        </div>
                        <div className="flex flex-col bg-yellow-200  p-2 m-2 border-2">
                          <div className="flex pr-2">total qty: </div>
                          <div className="text-4xl">{totalqty}</div>
                        </div>
                      </div>
                      <div className="bg-yellow-200 p-2 m-2 border-2">
                        <p>Comments</p>
                        <textarea
                          className="p-1 mt-1 w-full max-h-20"
                          placeholder="Type Comment here.."
                          value={comment}
                          onChange={(e) => setcomment(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col w-2/12">
                      <div className="flex bg-yellow-200  p-2 m-2 border-2">
                        <div className="flex pr-2">Round amt: </div>
                        <div>{roundamt.toFixed(2)}</div>
                      </div>

                      <div className="flex flex-col bg-yellow-200  p-2 m-2 border-2">
                        <div className="flex pr-2">no. of items: </div>
                        <div className="">{totalitems}</div>
                      </div>
                    </div>
                    <div className="bg-yellow-400 p-2 m-2 border-2 w-3/12">
                      <b>Totals</b>
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">MRP Total: ₹</div>
                        <div className="text-right w-20"> {totalmrp.toFixed(2)}</div>
                      </div>
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">Total Disc.: ₹</div>
                        <div className="text-right w-20"> {totaldisc.toFixed(2)}</div>
                      </div>
                      <hr />
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">Total Amt.: ₹</div>
                        <div className="text-right w-20"> {totalfloatamt.toFixed(2)}</div>
                      </div>
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">Round amt.: ₹</div>
                        <div className="text-right w-20">{roundamt.toFixed(2)}</div>
                      </div>
                      <hr />
                      <div className="flex">
                        <div className="pr-2 w-28 text-right">Grand Total: ₹</div>
                        <div className="text-right w-20"> {totalamt.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex justify-end">
                  <button
                    onClick={(e) => savebtnhandler(e, 'save')}
                    className="bg-blue-100 border-2 m-2 p-2 rounded text-xl"
                  >
                    Save
                  </button>
                  <button
                    onClick={(e) => savebtnhandler(e, 'update')}
                    className="bg-blue-100 border-2 m-2 p-2 rounded text-xl"
                  >
                    Update
                  </button>
                  <button
                    onClick={(e) => savebtnhandler(e, 'hold')}
                    className="bg-blue-100 border-2 m-2 p-2 rounded text-xl"
                  >
                    Hold
                  </button>
                </div>
              </div>
              <div>me here</div>
            </div>
          )}
        </div>
        <div className="flex flex-row bg-orange-100">
          <div>hello</div>
        </div>
      </div>
      <div style={{ height: '100%' }} className="bg-pink-500 w-2/12 flex flex-col">
        <button className="bg-purple-500 m-1 p-1 rounded">Edit/choose items</button>
        <button onClick={custbuthandler} className="bg-purple-500 m-1 p-1 rounded">
          Cust info
        </button>
      </div>
    </div>
  )
}

export default NewInvoice
// onClick={custbuthandler}
