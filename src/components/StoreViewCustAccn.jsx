import { useEffect, useState } from "react";
import { debounce } from "lodash";
import { useNavigate } from "react-router-dom";

function StoreViewCustaccn() {
  const [searchType, setSearchType] = useState("byName");
  const [searchValue, setSearchValue] = useState("");
  const [showSelectedCustInfo, setShowSelectedCustInfo] = useState(false);
  const [searchResults, setSearchResults] = useState([
    { name: "Tanishq", phone_number: "9896100789" },
    { name: "Teddy", phone_number: "7988418770" },
  ]);
  const navigate=useNavigate();
  const [selectedCustInfo, setSelectedCustInfo] = useState({
    name: "",
    phone_number: "",
    street_address: "",
    town: "",
    city: "",
    state: "",
    preferred_language: "",
    marketing_consent: "",
    communication_preference: "",
    gender: "",
    age_group: "",
    email: "",
    notes: "",
    customer_type: "",
    dob: "",
    anniversary: "",
    items_bought: 0,
    items_returned: 0,
    last_purchase_date: "",
    first_purchase_date: "",
    loyalty_points: 0,
  });
  const [extraCustInfo, setExtraCustInfo] = useState({
    id: 0,
    town_id: 0,
    city_id: 0,
    state_id: 0,
    preferred_language_id: 0,
    gender_type_id: 0,
    age_group_id: 0,
    cust_type_id: 0,
  });


  const handleSelectItem = async (rawItem) => {
    console.log("test", `from handleselectitem ${JSON.stringify(rawItem)}`);
    let item = {};
    try {
      const response = await fetch(
        "http://localhost:5000/customers/id/" + rawItem.id
      );
      if (response.ok) {
        item = await response.json();
        setShowSelectedCustInfo(true);
        setSelectedCustInfo({
          ...selectedCustInfo,
          name: item.name,
          phone_number: item.phone_number,
          street_address: item.street_address,
          town: item.town,
          city: item.city,
          state: item.state,
          preferred_language: item.preferred_language,
          marketing_consent: item.marketing_consent,
          communication_preference: item.communication_preference,
          gender: item.gender,
          age_group: item.age_group,
          email: item.email,
          notes: item.notes,
          customer_type: item.customer_type,
          dob: item.dob,
          anniversary: item.anniversary,
          items_bought: item.items_bought,
          items_returned: item.items_returned,
          last_purchase_date: item.last_purchase_date,
          first_purchase_date: item.first_purchase_date,
          loyalty_points: item.loyalty_points,
        });
        setExtraCustInfo({
          ...extraCustInfo,
          id:item.id,
          town_id:item.town_id,
          city_id:item.city_id,
          state_id:item.state_id,
          preferred_language_id:item.preferred_language_id,
          gender_type_id:item.gender_type_id,
          age_group_id:item.age_group_id,
          cust_type_id:item.cust_type_id
        })
        setShowSuggestions(false);
        setSearchValue("");
        setSearchResults([]);
        console.log("printing here: ",item.street_address)
      } else {
        console.error("Error fetching by id: ", await response.json());
        setShowSelectedCustInfo(false);
      }
    } catch (error) {
      console.error("error fetching by id: ", error);
      setShowSelectedCustInfo(false);
    }
  };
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

  const editButtonHandler = () => {
    navigate('/home/cust/editaddcustomeraccn',{state:{from:'StoreViewCustAccn',customerInfo:selectedCustInfo,extraCustomerInfo:extraCustInfo}})
  };
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleInputChange = (e) => {
    const value = e.currentTarget.value;
    console.log("here in inputhandler", value);
    setSearchValue(value);
    setShowSelectedCustInfo(false);
  };


  const handleRadioChange = (curr, other) => {
    console.log("value of searchtype is: ", searchType);

    searchType === curr ? setSearchType(other) : setSearchType(curr);
    setSearchValue("");
    setShowSelectedCustInfo(false);
    setShowSuggestions(false);
    console.log("value of searchtype is: ", searchType);
  };

  useEffect(() => {
    // console.log('value of searchType in useEffect is: ',searchType)
    const fetchCustSuggestions = async (value) => {
      if (value.length >= 3) {
        try {
          console.log(
            "here in fetchhandler",
            value,
            " searchType is: ",
            searchType
          );
          const response = await fetch(
            `http://localhost:5000/customers/search?phone_number=${
              searchType === "byPhone" ? value : ""
            }&name=${searchType === "byName" ? value : ""}`
          );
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
    <div className="flex flex-col items-center w-full mx-auto">
      <h1 className="font-bold text-3xl underline">
        Store View Customer Account
      </h1>
      <div className="flex flex-col bg-cyan-50 h-96 w-full mx-auto m-1 p-2 rounded-xl shadow-xl">
        <div className="flex pt-4">
          <div className="flex flex-col m-1">
            <label htmlFor="byName">By Name</label>
            <input
              className="mt-1 focus:outline-none"
              id="byName"
              checked={searchType === "byName"}
              onChange={() => handleRadioChange("byName", "byPhone")}
              type="radio"
            />
          </div>
          <div className=" flex flex-col m-1 ml-6">
            <label htmlFor="byPhone">By Phone</label>
            <input
              className="mt-1 focus:outline-none"
              id="byPhone"
              checked={searchType === "byPhone"}
              onChange={() => handleRadioChange("byPhone", "byName")}
              type="radio"
            />
          </div>

          <div className="h-24 flex flex-col w-3/4 m-2 p-2 relative">
            <div className="absolute top-0 left-0 w-full">
              <input
                className="border-2 border-cyan-100 h-8 text-sm p-1 w-full"
                value={searchValue}
                onChange={handleInputChange}
                type={searchType === "byName" ? "text" : "tel"}
                onKeyDown={(e) => handleResultListKeyPress(e)}
              />
              {showSuggestions &&
                searchResults.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className="flex flex-row justify-start px-1 pt-1 bg-white text-xs"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={()=>handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-1/3">{item.name}</span>
                      <span>{item.phone_number}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
        <div>
          <table className="w-full bg-white border">
            <thead>
              <tr className="text-sm">
                <th className="border px-0.5">Name</th>
                <th className="border">ph. No.</th>
                <th className="border">Street Addr.</th>
                <th className="border">Town</th>
                <th className="border">City</th>
                <th className="border">State</th>
                <th className="border">Pref. Lang.</th>
                <th className="border max-w-16 break-words">Market. Consent</th>
                <th className="border">Comm. Pref.</th>
                <th className="border px-1">Gender</th>
                <th className="border max-w-16 break-words">Age Group</th>
                <th className="border">Email</th>
                <th className="border">Notes</th>
                <th className="border">Cust. Type</th>
                <th className="border">Dob</th>
                <th className="border">Anniv.</th>
                <th className="border max-w-12 break-words px-1">
                  Items Bought
                </th>
                <th className="border max-w-12 break-words px-1">
                  Items Returned
                </th>
                <th className="border max-w-16 break-words">
                  Last Purchase Date
                </th>
                <th className="border max-w-16 break-words">
                  First Purchase Date
                </th>
                <th className="border max-w-16 break-words">Loyalty Points</th>
              </tr>
            </thead>
            <tbody>
              {/* {console.log(typeof selectedCustInfo)} */}
              {showSelectedCustInfo && (
                <tr className="border-2">
                  <td
                    className="text-xs border text-center px-0.5 max-w-16 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.name}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-16 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.phone_number}
                  </td>

                  <td
                    className="text-xs border text-center px-0.5 max-w-16 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.street_address}
                  </td>

                  <td
                    className="text-xs border text-center px-0.5 max-w-12 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.town}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-12 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.city}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-12 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.state}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-12 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.preferred_language}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.marketing_consent}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-12 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.communication_preference}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.gender}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.age_group}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-24 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.email}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-24 break-words"
                    // key={index}
                  >
                    {selectedCustInfo.notes}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.customer_type}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.dob}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.anniversary}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-8"
                    // key={index}
                  >
                    {selectedCustInfo.items_bought}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5 max-w-8"
                    // key={index}
                  >
                    {selectedCustInfo.items_returned}
                  </td>
                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.last_purchase_date}
                  </td>

                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.first_purchase_date}
                  </td>

                  <td
                    className="text-xs border text-center px-0.5"
                    // key={index}
                  >
                    {selectedCustInfo.loyalty_points}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {showSelectedCustInfo && (
            <button
              className="bg-cyan-500 rounded p-2 m-2"
              onClick={(e) => editButtonHandler(e)}
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default StoreViewCustaccn;
