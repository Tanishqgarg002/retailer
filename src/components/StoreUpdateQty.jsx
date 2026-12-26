import { debounce } from "lodash";
import { useEffect, useState } from "react";
import useApi from "./CustomHttpClient";

function StoreUpdateQty() {
  const api = useApi();
  const [supplyType, setSupplyType] = useState("supply");
  const [date, setDate] = useState(`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`);
  const [tableData, setTableData] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [searchResults, setSearchResults] = useState([
    { name: "gliders" },
    { name: "bata" },
    { name: "tennis" },
    { name: "skool boy" },
    { name: "healers" },
  ]);
  const [searchValue, setSearchValue] = useState("");
  const [itemSku, setItemSku] = useState("");
  const [itemProductName, setItemProductName] = useState("");
  const [itemColor, setItemColor] = useState("");
  const [itemSize, setItemSize] = useState("");
  const [itemMrp, setItemMrp] = useState("");
  const [searchFieldName, setSearchFieldName] = useState("");
  const [itemQuantity, setItemQuantity] = useState(null);
  const [itemChange, setItemChange] = useState(0);
  const [specificProdId, setSpecificProdId] = useState("");
  const [specificColorId, setSpecificColorId] = useState("");
  const [specificSizeId, setSpecificSizeId] = useState("");
  const [specificInventoryId,setSpecificInventoryId]=useState('')
  const [specificStockItemId,setSpecificStockItemId]=useState('')

  const handleSearchSelectItem = (event, item) => {
    if (event.key === "Enter") {
      console.log("test", "sending event listening signal from here");
      handleSelectItem(item);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      handleResultListKeyPress(event);
    }
  };

  const handleResultListKeyPress = (event) => {
    // event.preventDefault()

    switch (event.key) {
      case "ArrowDown": {
        const nextItem = event.target.nextElementSibling;
        if (nextItem) {
          event.target.classList.remove("border-1");
          nextItem.classList.add("border-1");
          nextItem.focus();
        }
        break;
      }
      case "ArrowUp": {
        console.log("test", "In new Invoice.jsx, arrowup event listening");

        const prevItem = event.target.previousElementSibling;
        if (prevItem) {
          event.target.classList.remove("border-1");
          prevItem.classList.add("border-1");
          prevItem.focus();
        }
        break;
      }
    }
  };
  useEffect(() => {
    const fetchCustSuggestions = async (value) => {
      if (value.length >= 3) {
        try {
          let url = "";
          if (searchFieldName === "itemSku") {
            if(!itemSku){return}
            url = `http://localhost:5000/stock_items/sku?sku=${itemSku}`;
          } else if (searchFieldName === "itemProductName") {
            if(!itemProductName) {return}
            url = `http://localhost:5000/products/product_name?product_name=${itemProductName}`;
          } else if (searchFieldName === "itemColor") {
            if(!specificProdId){return}
            url = `http://localhost:5000/stock_items/color?product_id=${specificProdId}`;
          } else if (searchFieldName === "itemSize") {
            if(!specificProdId || !specificColorId){return}
            url = `http://localhost:5000/stock_items/size?product_id=${specificProdId}&color_id=${specificColorId}`;
          } else if (searchFieldName === "itemMrp") {
            if(!specificProdId || !specificColorId || !specificSizeId){return}
            url = `http://localhost:5000/stock_items/mrp?product_id=${specificProdId}&color_id=${specificColorId}&size_id=${specificSizeId}`;
          }
          const response = await api.get(url);
          if (response.ok) {
            const data = await response.json();
            console.log(data);
            setSearchResults(data);
            setShowSuggestions(data.length > 0);
          } else {
            console.error("Error fetching suggestions: ", response.status);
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

  async function handleSelectItem(item) {
    setShowSuggestions(false);
    if (searchFieldName === "itemSku") {
      setItemSku(item.sku);
      setItemProductName(item.product_name);
      setItemColor(item.color);
      setItemSize(item.size);
      setItemMrp(item.mrp);
      setSpecificStockItemId(item.id)
      try {
        const response = await api.get(
          `http://localhost:5000/inventory/quantity?stock_item_id=${
            item.id
          }&store_id=${localStorage.getItem("storeId")}`
        );
        const data = await response.json();
        setItemQuantity(data.quantity);
        setSpecificInventoryId(data.id)
      } catch (error) {
        console.log(error);
      }
    } else if (searchFieldName === "itemProductName") {
      setItemProductName(item.name);
      setSpecificProdId(item.id);
    } else if (searchFieldName === "itemColor") {
      setItemColor(item.name);
      setSpecificColorId(item.id);
    } else if (searchFieldName === "itemSize") {
      setItemSize(item.name);
      setSpecificSizeId(item.id);
    } else if (searchFieldName === "itemMrp") {
      setItemMrp(item.mrp);
      setItemSku(item.sku);
      setSpecificStockItemId(item.id)
      try {
        const response = await api.get(
          `http://localhost:5000/inventory/quantity?stock_item_id=${
            item.id
          }&store_id=${localStorage.getItem("storeId")}`
        );
        const data = await response.json();
        setItemQuantity(data.quantity);
        setSpecificInventoryId(data.id)
      } catch (error) {
        console.log(error);
      }
    }
  }

  const addButtonHandler = async (e) => {
    e.preventDefault();
    const tempObj = {
      sku: itemSku,
      product_name: itemProductName,
      color: itemColor,
      size: itemSize,
      mrp: itemMrp,
      quantity: itemQuantity,
      change: itemChange,
      productId: specificProdId,
      colorId: specificColorId,
      sizeId: specificSizeId,
      inventoryId:specificInventoryId,
      stockItemId:specificStockItemId
    };
    const tempData = tableData;
    tempData.push(tempObj);
    setTableData(tempData);
    setItemSku("");
    setItemProductName("");
    setItemColor("");
    setItemSize("");
    setItemMrp("");
    setItemQuantity("");
    setItemChange(0);
    setSpecificColorId("");
    setSpecificProdId("");
    setSpecificSizeId("");
    setSpecificInventoryId('');
    setSpecificStockItemId('');
  };

  const saveUpdatesButtonHandler=async ()=>{
    if(tableData.length===0) return
    const inventoryUpdateData=tableData.map((item)=>({stockItemId:item.stockItemId,inventoryId:item.inventoryId,final_quantity:(item.quantity+item.change)}))
    try{
      // console.log()
      const response=await api.patch(`http://localhost:5000/inventory/quantityUpdate`,{inventoryUpdateData:inventoryUpdateData,data:date,supplyType:supplyType})
      if(response.ok){
        setTableData([])
      }
      else{
        console.log("some error occured while updating inventory quantity")
      }
    }
    catch(error){
      console.log("error occured while updating inventory quantity: ",error)
    }
  }

  return (
    <div className="w-3/4 h-[500px] mx-auto flex flex-col items-center">
      <h1 className="text-3xl underline font-bold">
        Update Inventory Quantity
      </h1>
      <div className="m-1 p-2 bg-cyan-50 w-full h-full rounded-xl shadow-xl flex flex-col">
        <div className="flex">
          <div className="flex ">
            <label htmlFor="supply">Supply</label>
            <input
              className="ml-2 focus:outline-none"
              type="radio"
              id="supply"
              checked={supplyType === "supply"}
              onChange={(e) => {
                supplyType === "supply"
                  ? setSupplyType("adjust")
                  : setSupplyType("supply");
              }}
            />
          </div>
          <div className="flex ml-4">
            <label htmlFor="adjust">Adjust</label>
            <input
              className="ml-2 focus:outline-none"
              type="radio"
              id="adjust"
              checked={supplyType === "adjust"}
              onChange={(e) => {
                supplyType === "adjust"
                  ? setSupplyType("supply")
                  : setSupplyType("adjust");
              }}
            />
          </div>
        </div>
        <div className="flex">
          <label htmlFor="date">Date: </label>
          <input
            id="date"
            className="ml-2"
            value={date}
            onChange={(e) => setDate(e.currentTarget.value)}
            type="date"
          />
        </div>
        <div className="border w-full">
          
            <div className="flex w-11/12">
              <div className="w-1/12 border text-center">Sr.</div>
              <div className="w-2/12 border text-center">SKU</div>
              <div className="w-3/12 border text-center">Article Name</div>
              <div className="w-2/12 border text-center">Color</div>
              <div className="w-1/12 border text-center">Size</div>
              <div className="w-1/12 border text-center">MRP</div>
              <div className="w-1/12 border text-center">Quantity</div>
              <div className="w-1/12 border text-center">Change</div>
            </div>
        </div>
        <div className="max-h-[300px] overflow-y-auto overflow-x-auto">
          <div className="border w-full flex flex-col">
            <div className="flex flex-col w-full">
              {tableData.map((item, index) => {
                return (
                  <div className="flex w-full" key={index}>
                    <div className="flex w-11/12">
                      <div className="w-1/12 border">{index + 1}</div>
                      <div className="w-2/12 border">{item.sku}</div>
                      <div className="w-3/12 border">{item.product_name}</div>
                      <div className="w-2/12 border">{item.color}</div>
                      <div className="w-1/12 border">{item.size}</div>
                      <div className="w-1/12 border">{item.mrp}</div>
                      <div className="w-1/12 border">{item.quantity}</div>
                      <div className="w-1/12 border">{item.change}</div>
                    </div>
                    <div className="w-1/12">
                      <button
                        onClick={() => {
                          const newTableData = tableData.filter(
                            (_, i) => i !== index
                          );
                          setTableData(newTableData);
                        }}
                      >
                        delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div>
          <form className="w-full h-auto" onSubmit={(e) => addButtonHandler(e)}>
            <div className="flex w-full">
              <div className="flex justify-evenly w-11/12">
                <input disabled type="text" className="w-1/12 border" />

                <div className="w-2/12 relative">
                  <div className="w-full flex flex-col absolute top-0 left-0">
                    <input
                      type="text"
                      className="w-full border"
                      onKeyDown={(e) => handleResultListKeyPress(e)}
                      value={itemSku}
                      onChange={(e) => {
                        setItemSku(e.currentTarget.value);
                        setSearchValue(e.currentTarget.value);
                      }}
                      onFocus={() => setSearchFieldName("itemSku")}
                      required
                    />
                    {searchFieldName === "itemSku" &&
                      showSuggestions &&
                      searchResults.map((item, index) => {
                        console.log("printing here item: ", item);
                        return (
                          <div
                            key={index}
                            className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full"
                            onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            onClick={() => handleSelectItem(item)}
                            tabIndex={0}
                          >
                            <span className="w-full">{item.sku}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <div className="w-3/12 relative">
                  <div className="w-full flex flex-col absolute top-0 left-0">
                    <input
                      type="text"
                      className="w-full border"
                      onKeyDown={(e) => handleResultListKeyPress(e)}
                      value={itemProductName}
                      onChange={(e) => {
                        setItemProductName(e.currentTarget.value);
                        setSearchValue(e.currentTarget.value);
                      }}
                      onFocus={() => setSearchFieldName("itemProductName")}
                      required
                    />
                    {searchFieldName === "itemProductName" &&
                      showSuggestions &&
                      searchResults.map((item, index) => {
                        return (
                          <div
                            key={index}
                            className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full"
                            onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            onClick={() => handleSelectItem(item)}
                            tabIndex={0}
                          >
                            <span className="w-full">{item.name}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <div className="w-2/12 relative">
                  <div className="w-full flex flex-col absolute top-0 left-0">
                    <input
                      type="text"
                      className="w-full border"
                      onKeyDown={(e) => handleResultListKeyPress(e)}
                      value={itemColor}
                      onChange={(e) => {
                        setItemColor(e.currentTarget.value);
                        setSearchValue(e.currentTarget.value);
                      }}
                      onFocus={() => setSearchFieldName("itemColor")}
                      required
                    />
                    {searchFieldName === "itemColor" &&
                      showSuggestions &&
                      searchResults.map((item, index) => {
                        return (
                          <div
                            key={index}
                            className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full"
                            onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            onClick={() => handleSelectItem(item)}
                            tabIndex={0}
                          >
                            <span className="w-full">{item.name}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <div className="w-1/12 relative">
                  <div className="w-full flex flex-col absolute top-0 left-0">
                    <input
                      type="text"
                      className="w-full border"
                      onKeyDown={(e) => handleResultListKeyPress(e)}
                      value={itemSize}
                      onChange={(e) => {
                        setItemSize(e.currentTarget.value);
                        setSearchValue(e.currentTarget.value);
                      }}
                      onFocus={(e) => setSearchFieldName("itemSize")}
                      required
                    />
                    {searchFieldName === "itemSize" &&
                      showSuggestions &&
                      searchResults.map((item, index) => {
                        return (
                          <div
                            key={index}
                            className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full"
                            onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            onClick={() => handleSelectItem(item)}
                            tabIndex={0}
                          >
                            <span className="w-full">{item.name}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <div className="w-1/12 relative">
                  <div className="w-full flex flex-col absolute top-0 left-0">
                    <input
                      type="text"
                      className="w-full border"
                      onKeyDown={(e) => handleResultListKeyPress(e)}
                      value={itemMrp}
                      onChange={(e) => {
                        setItemMrp(e.currentTarget.value);
                        setSearchValue(e.currentTarget.value);
                      }}
                      onFocus={() => setSearchFieldName("itemMrp")}
                      required
                    />
                    {searchFieldName === "itemMrp" &&
                      showSuggestions &&
                      searchResults.map((item, index) => {
                        return (
                          <div
                            key={index}
                            className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full"
                            onKeyDown={(e) => handleSearchSelectItem(e, item)}
                            onClick={() => handleSelectItem(item)}
                            tabIndex={0}
                          >
                            <span className="w-full">{item.mrp}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <input
                  type="text"
                  value={itemQuantity}
                  className="w-1/12 border"
                  disabled
                />
                <input
                  type="text"
                  value={itemChange}
                  onChange={(e) => setItemChange(e.currentTarget.value)}
                  className="w-1/12 border"
                  required
                />
              </div>
              <button type="submit" className="w-1/12 border">
                add
              </button>
            </div>
          </form>
        </div>
        <div className="flex justify-end ">
          <button onClick={()=>saveUpdatesButtonHandler()} className="border-2 bg-cyan-500 text-white p-1 m-2 rounded-xl">Save Updates</button>
        </div>
      </div>
    </div>
  );
}

export default StoreUpdateQty;
