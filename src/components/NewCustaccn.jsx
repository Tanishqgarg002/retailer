import { useContext, useEffect, useRef, useState } from 'react'
// import { loginstatecontext } from './LoginStateProvider'

function convertNumericKeysToString(data) {
  if (typeof data === 'object') {
    if (Array.isArray(data)) {
      return data.map(convertNumericKeysToString)
    } else {
      return Object.fromEntries(
        Object.entries(data).map(([key, value]) => [String(key), convertNumericKeysToString(value)])
      )
    }
  } else if (typeof data === 'number') {
    return data.toString()
  } else {
    return data
  }
}

function NewCustaccn(props) {
  // const { setpreviouspagepath } = useContext(loginstatecontext)
  const [searchphno, setphno] = useState('')
  const [showNotfound, setnf] = useState(false)
  const [showFound, setf] = useState(false)
  const firstnameref = useRef(null)
  const searchinputref = useRef(null)

  useEffect(() => {
    // if (props.data === 'gotoreceipt') {
    //   setpreviouspagepath('/receipt')
    // } else {
    //   setpreviouspagepath('/home/cust')
    // }
    searchinputref.current.focus()
  }, [])

  const [formdata, setformdata] = useState({
    firstname: '',
    lastname: '',
    mobileno: '',
    gender: '',
    agegroup: '',
    dob: '',
    anniversary: '',
    emailid: '',
    custtype: '',
    region: ''
  })

  const handlechange = (event) => {
    // let newvalue
    // if (event.target.type === 'text') {
    //   const value1 = event.target.value.trim().toLowerCase()
    //   newvalue = value1.charAt(0).toUpperCase() + value1.slice(1)
    // } else {
    //   newvalue = event.target.value
    // }
    // // if (event.target.id === 'mobileno' && newvalue.length == 10) {
    // //   window.electron.ipcRenderer.send('check_mobileno', newvalue)
    // // }
    // if (event.target.id === 'dob' || event.target.id === 'anniversary') {
    //   newvalue = new Date(newvalue)
    //   newvalue = `${newvalue.getDate()}-${newvalue.getMonth() + 1}-${newvalue.getFullYear()}`
    // }
    setformdata({ ...formdata, [event.target.id]: event.target.value })
  }
  const custinfohandler = async (event,data) => {
    event.preventDefault()
    try {
      const formdatacopy = formdata
      window.electron.ipcRenderer.send(
        'test',
        `printing formdata: ${JSON.stringify(formdata)}, printing formdatacopy: ${JSON.stringify(formdatacopy)}`
      )
      const v1 = formdatacopy.firstname
      const value1 = v1.trim().toLowerCase()
      formdatacopy.firstname = value1.charAt(0).toUpperCase() + value1.slice(1)
      const v2 = formdatacopy.lastname
      const value2 = v2.trim().toLowerCase()
      formdatacopy.lastname = value2.charAt(0).toUpperCase() + value2.slice(1)
      const v3 = formdatacopy.region
      const value3 = v3.trim().toLowerCase()
      formdatacopy.region = value3.charAt(0).toUpperCase() + value3.slice(1)
      const dobparts=formdata.dob.split('-')
      formdatacopy.dob=`${dobparts[2]}-${dobparts[1]}-${dobparts[0]}`
      const annvparts=formdata.anniversary.split('-')
      formdatacopy.anniversary=`${annvparts[2]}-${annvparts[1]}-${annvparts[0]}`
      window.electron.ipcRenderer.send(
        'test',
        `printing formdatacopy: ${JSON.stringify(formdatacopy)}`
      )

      setformdata({
        ...formdata,
        firstname: '',
        lastname: '',
        mobileno: '',
        gender: '',
        agegroup: '',
        dob: '',
        anniversary: '',
        emailid: '',
        custtype: '',
        region: ''
      })
      window.electron.ipcRenderer.send('test', `printing formdata: ${JSON.stringify(formdata)}`)
      if(data==='save'){

         const result = await window.electron.ipcRenderer.invoke('newcustaccn', formdatacopy)
         if (result) {
          props.setcustid(formdatacopy.custid)
           props.setcustphno(formdatacopy.mobileno)
           props.setcustfullname(formdatacopy.firstname + ' ' + formdatacopy.lastname)
           props.setcusttype(formdatacopy.custtype)
           props.setcustagegroup(formdatacopy.agegroup)
         }
      }
      else if(data==='update'){

         const result = await window.electron.ipcRenderer.invoke('updatecustaccn', formdatacopy)
         if (result) {
          props.setcustid(formdatacopy.custid)

          props.setcustphno(formdatacopy.mobileno)
          props.setcustfullname(formdatacopy.firstname + ' ' + formdatacopy.lastname)
          props.setcusttype(formdatacopy.custtype)
          props.setcustagegroup(formdatacopy.agegroup)
        }
      }

    } catch (err) {
      window.electron.ipcRenderer.send('test', `Error occured in NewCustaccn.jsx,${err}`)
    }
  }

  const abc = async () => {
    if (searchphno.length === 10) {
      try {
        const fetchedrow = await window.electron.ipcRenderer.invoke('search-mobileNo', searchphno)
        if (!fetchedrow) {
          setnf(true)
          setf(false)
          setformdata({
            ...formdata,
            mobileno: searchphno
          })
          firstnameref.current.focus()
          setTimeout(() => {
            setnf(false)
          }, 5000)
        } else {
          setnf(false)
          setf(true)
          setTimeout(() => {
            setf(false)
          }, 5000)
          const item = convertNumericKeysToString(fetchedrow)
          window.electron.ipcRenderer.send(
            'test',
            `Successfully searched mobile no.,${item.firstname} `
          )
          // const item=JSON.stringify(item1)
          window.electron.ipcRenderer.send('test', `from newCustaccn.jsx ${JSON.stringify(item)}`)
          const dobparts=item.dob.split('-')
          const ndob=`${dobparts[2]}-${dobparts[1]}-${dobparts[0]}`
          const annvparts=item.anniversary.split('-')
          const nannv=`${annvparts[2]}-${annvparts[1]}-${annvparts[0]}`
          window.electron.ipcRenderer.send('test', `from newCustaccn.jsx ${ndob}, ${nannv}`)

          setformdata({
            ...formdata,
            firstname: item.firstname,
            lastname: item.lastname,
            mobileno: item.mobileno,
            gender: item.gender,
            agegroup: item.agegroup,
            dob: ndob,
            anniversary: nannv,
            emailid: item.emailid,
            custtype: item.custtype,
            region: item.region
          })
          props.setcustid(item.custid)

          props.setcustphno(item.mobileno)
          props.setcustfullname(item.firstname + ' ' + item.lastname)
          props.setcusttype(item.custtype)
          props.setcustagegroup(item.agegroup)
        }
        setphno('')
      } catch (error) {
        window.electron.ipcRenderer.send('test', `Error15 occured in NewCustaccn.jsx,${error}`)
      }
    }
  }

  const updatebtnhandler = async (event) => {
    event.preventDefault()
    const formdatacopy = formdata
    setformdata({
      ...formdata,
      firstname: '',
      lastname: '',
      mobileno: '',
      gender: '',
      agegroup: '',
      dob: '',
      anniversary: '',
      emailid: '',
      custtype: '',
      region: ''
    })
    try {
      const result = await window.electron.ipcRenderer.invoke('updatecustaccn', formdatacopy)
      if (result) {
        props.setcustid(formdatacopy.custid)

        props.setcustphno(formdatacopy.mobileno)
        props.setcustfullname(formdatacopy.firstname + ' ' + formdatacopy.lastname)
        props.setcusttype(formdatacopy.custtype)
        props.setcustagegroup(formdatacopy.agegroup)
      }
    } catch (err) {
      window.electron.ipcRenderer.send('test', `Error occured in NewCustaccn.jsx,${err}`)
    }
  }

  // const handleSearchChange = (event) => {
  //   setphno(event.target.value)
  //   const regex = new RegExp(`^${searchphno}.`)
  //   const filteredData = Custdata.filter((row) => {
  //     return regex.test(row.mobileno) // Test the pattern against the search phone number
  //   })
  //   setsearchResults(filteredData)
  //   window.electron.ipcRenderer.send('test', 'from NewInvoice.jsx ' + JSON.stringify(searchphno))
  //   window.electron.ipcRenderer.send('test', 'from NewInvoice.jsx ' + JSON.stringify(searchResults))
  // }

  return (
    <div className="border-box w-3/4 h-auto mx-auto bg-rose-100 my-6 p-3 rounded-xl shadow-2xl">
      <div className="flex">
        <h1 className="text-3xl font-medium underline m-2 p-3">New Customer account</h1>
        <div className="flex items-start">
          <div className="flex flex-col">
            <input
              className="p-1 m-1"
              type="tel"
              value={searchphno}
              onChange={(e) => setphno(e.target.value)}
              maxLength={10}
              minLength={10}
              ref={searchinputref}
            />
            {showNotfound && <div>No Record found</div>}
            {showFound && <div>Record found</div>}
          </div>
          <button onClick={abc} className="bg-red-100 p-1 rounded border-4">
            Seach
          </button>
        </div>
      </div>
      <form onSubmit={(e)=>custinfohandler(e,'save')} className="grid grid-cols-4 gap-6">
        <div className="flex flex-col">
          <label htmlFor="firstname" className="m-2 p-2 text-lg">
            First Name
          </label>
          <input
            id="firstname"
            ref={firstnameref}
            type="text"
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            autoComplete="true"
            required
            maxLength={50}
            value={formdata.firstname}
            onChange={(e) => setformdata({ ...formdata, firstname: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="lastname" className="m-2 p-2 text-lg">
            Last Name
          </label>
          <input
            id="lastname"
            type="text"
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            autoComplete="true"
            maxLength={50}
            value={formdata.lastname}
            onChange={(e) => setformdata({ ...formdata, lastname: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="mobileno" className="m-2 p-2 text-lg">
            Mobile No.
          </label>
          <input
            id="mobileno"
            type="tel"
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            required
            maxLength={10}
            minLength={10}
            value={formdata.mobileno}
            onChange={(e) => setformdata({ ...formdata, mobileno: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="gender" className="m-2 p-2 text-lg">
            Gender
          </label>
          <select
            id="gender"
            value={formdata.gender}
            onChange={(e) => setformdata({ ...formdata, gender: e.target.value })}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl text-md"
            autoComplete="true"
          >
            <option value={''}></option>
            <option value={'Male'}>Male</option>
            <option value={'Female'}>Female</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="agegroup" className="m-2 p-2 text-lg">
            Age Group
          </label>
          <select
            id="agegroup"
            value={formdata.agegroup}
            onChange={(e) => setformdata({ ...formdata, agegroup: e.target.value })}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl text-md"
            autoComplete="true"
          >
            <option value={''}></option>
            <option value={'0-16'}>0-16</option>
            <option value={'17-24'}>17-24</option>
            <option value={'25-35'}>25-35</option>
            <option value={'36-50'}>36-50</option>
            <option value={'51-65'}>51-65</option>
            <option value={'66-80'}>66-80</option>
            <option value={'above 80'}>above 80</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="dob" className="m-2 p-2 text-lg">
            Date of Birth
          </label>
          <input
            id="dob"
            type="date"
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            value={formdata.dob}
            onChange={(e) => setformdata({ ...formdata, dob: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="anniversary" className="m-2 p-2 text-lg">
            Anniversary
          </label>
          <input
            id="anniversary"
            type="date"
            value={formdata.anniversary}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            onChange={(e) => setformdata({ ...formdata, anniversary: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="emailid" className="m-2 p-2 text-lg">
            Email-ID
          </label>
          <input
            id="emailid"
            type="email"
            value={formdata.emailid}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            autoComplete="true"
            onChange={(e) => setformdata({ ...formdata, emailid: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="custtype" className="m-2 p-2 text-lg">
            Cust. Type
          </label>
          <select
            id="custtype"
            value={formdata.custtype}
            onChange={(e) => setformdata({ ...formdata, custtype: e.target.value })}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            autoComplete="true"
          >
            <option value={''}></option>
            <option value={'Retail'}>Retail</option>
            <option value={'...'}>...</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="region" className="m-2 p-2 text-lg">
            Region
          </label>
          <input
            id="region"
            type="text"
            value={formdata.region}
            className="w-3/4 m-2 p-2 my-1 border-2 border-red-500 rounded-xl"
            autoComplete="true"
            maxLength={50}
            onChange={(e) => setformdata({ ...formdata, region: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="w-1/2 mx-auto col-span-1 m-2 p-2 rounded-xl text-blue-500 bg-white focus:bg-blue-500  hover:bg-blue-500 focus:text-white hover:text-white border-2 border-blue-500 focus:border-white hover:border-white"
        >
          Save
        </button>
        <button
          onClick={(e)=>custinfohandler(e,'update')}
          className="w-1/2 mx-auto col-span-1 m-2 p-2 rounded-xl text-blue-500 bg-white focus:bg-blue-500  hover:bg-blue-500 focus:text-white hover:text-white border-2 border-blue-500 focus:border-white hover:border-white"
        >
          Update
        </button>
      </form>
    </div>
  )
}

export default NewCustaccn
