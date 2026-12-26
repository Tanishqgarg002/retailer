import React, { useContext, useEffect } from "react"
// import { loginstatecontext } from "./LoginStateProvider"

// const ImportStock=React.memo(function ImportStock() {
function ImportStock(){
  // const [inputfile,setinputfile]=useState(null)

  // function inputelementchangehandler(event){
  //   event.preventDefault()
  //   setinputfile(event.target.files[0].path || null)
  // }
  // const {setpreviouspagepath}=useContext(loginstatecontext)
  function uploadfun(event) {
    event.preventDefault()
    const uploadinput = document.getElementById('importinput')
    const file = uploadinput.files[0]
    const filepath = file.path
    window.electron.ipcRenderer.send('upload-csv', filepath)
    // setinputfile(null)
  }
  useEffect(()=>{
    // setpreviouspagepath("/home/stock")
  },[])

  return (
    <div>
      <div className="border-box w-3/4 h-auto mx-auto bg-cyan-100 my-6 p-3 rounded-xl shadow-2xl">
        <h2 className="my-4 text-3xl font-semibold underline">Import Stock</h2>
        <div className="my-5 text-2xl">Instructions on uploading file:</div>
        <p className="text-xl leading-loose">
          Choose a CSV (Comma Separated Values) file (.csv). It should have 9 Columns with following
          name in the given series: <br /> Barcode, Article_name, Brand, Description, Quantity,
          Colour, Size, Price, ImageURL <br /> There should not be any row at last containing total
          etc.
        </p>
        <form onSubmit={uploadfun} className="my-6">
          <label htmlFor="importinput" className="my-4 p-2 text-lg">
            Choose a single CSV (.csv) file here:{' '}
          </label>
          <br />
          <input
            id="importinput"
            className="w-3/4 my-5 p-2 my-1 border-2 border-cyan-500 rounded-xl"
            type="file"
            multiple="false"
            accept=".csv"
            name="importedstock"
            // value={inputfile}
            // onChange={inputelementchangehandler}
            required
          />
          <button
            type="submit"
            className="w-1/2 mx-auto col-span-2 m-2 p-2 rounded-xl text-cyan-500 bg-white focus:bg-cyan-500  hover:bg-cyan-500 focus:text-white hover:text-white border-2 border-cyan-500 focus:border-white hover:border-white"
          >
            Upload
          </button>
        </form>
      </div>
    </div>
  )
}

export default ImportStock
