import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { debounce } from "lodash";

function convertNumericKeysToString(data) {
  if (typeof data === "object") {
    if (Array.isArray(data)) {
      return data.map(convertNumericKeysToString);
    } else {
      return Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          String(key),
          convertNumericKeysToString(value),
        ])
      );
    }
  } else if (typeof data === "number") {
    return data.toString();
  } else {
    return data;
  }
}

function EditaddCustaccn(props) {
  // const [searchMobileNo, setMobileno] = useState("");
  // const [showNotfound, setnf] = useState(false);
  // const [showFound, setf] = useState(false);
  const [saveType, setSaveType] = useState("save");
  const searchInputRef = useRef(null);
  const { state } = useLocation();
  const [searchType, setSearchType] = useState("byName");
  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchResults, setSearchResults] = useState([
    { town: "sirsa" },
    { town: "Dabwali" },
    { town: "hisar" },
  ]);
  const [searchBarValue, setSearchBarValue] = useState("");
  const [showSelectedCustInfo, setShowSelectedCustInfo] = useState(false);
  const [searchFieldName, setSearchFieldName] = useState("");
  const [custInfo, setCustInfo] = useState({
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
    // items_bought: 0,
    // items_returned: 0,
    // last_purchase_date: "",
    // first_purchase_date: "",
    loyalty_points: "",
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

  const handleSelectItem = async (e, rawItem) => {
    console.log("test", `from handleselectitem ${JSON.stringify(rawItem)}`);
    try {
      if (searchFieldName === "searchBar") {
        let item = {};
        const response = await fetch(
          "http://localhost:5000/customers/id/" + rawItem.id
        );
        if (response.ok) {
          item = await response.json();
          setShowSelectedCustInfo(true);
          setCustInfo({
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
            // items_bought: item.items_bought,
            // items_returned: item.items_returned,
            // last_purchase_date: item.last_purchase_date,
            // first_purchase_date: item.first_purchase_date,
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
          setSaveType('update');
          if(props.from==='newInvoice'){
            props.setCustId(item.id)
            props.setCustName(item.name)
            props.setCustMobileNo(item.phone_number)
            props.setCustType(item.customer_type)
            props.setCustAgeGroup(item.age_group)
            props.backButtonRef.current.focus()
          }

        } else {
          console.error("Error fetching by id: ", await response.json());
          setShowSelectedCustInfo(false);
        }
      } else {
        e.currentTarget.click();
      }
    } catch (error) {
      console.error("error fetching by id: ", error);
      setShowSelectedCustInfo(false);
    }
  };

  const handleSearchSelectItem = (event, item) => {
    if (event.key === "Enter") {
      handleSelectItem(event, item);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      handleResultListKeyPress(event);
    }
  };
  
  const handleResultListKeyPress = (event) => {
    
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault()
        const nextItem = event.target.nextElementSibling;
        if (nextItem) {
          event.target.classList.remove("border-1");
          nextItem.classList.add("border-1");
          nextItem.focus();
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault()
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
          let url = "";
          if (searchFieldName === "searchBar") {
            url = `http://localhost:5000/customers/search?phone_number=${
              searchType === "byPhone" ? value : ""
            }&name=${searchType === "byName" ? value : ""}`;
          } else if (searchFieldName === "town") {
            url = `http://localhost:5000/attribute_tables/search?tableName=towns&name=${value}`;
          } else if (searchFieldName === "city") {
            url = `http://localhost:5000/attribute_tables/search?tableName=cities&name=${value}`;
          } else if (searchFieldName === "preferred_language") {
            url = `http://localhost:5000/attribute_tables/search?tableName=preferred_languages&name=${value}`;
          } else if (searchFieldName === "gender") {
            url = `http://localhost:5000/attribute_tables/search?tableName=gender_type&name=${value}`;
          } else if (searchFieldName === "age_group") {
            url = `http://localhost:5000/attribute_tables/search?tableName=age_groups&name=${value}`;
          } else if (searchFieldName === "state") {
            url = `http://localhost:5000/attribute_tables/search?tableName=states&name=${value}`;
          } else if (searchFieldName === "cust_type") {
            url = `http://localhost:5000/attribute_tables/search?tableName=cust_types&name=${value}`;
          }
          const response = await fetch(url);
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

  useEffect(() => {
    searchInputRef.current.focus();
    if (state.from === "StoreViewCustAccn") {
      const item = state.customerInfo;
      const extraItem=state.extraCustomerInfo;
      console.log("item: ",JSON.stringify(item))
      console.log("extraItem: ",JSON.stringify(extraItem))
      setCustInfo({
        ...custInfo,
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
        loyalty_points: item.loyalty_points,
      });
      setExtraCustInfo({
        ...extraCustInfo,
        id:extraItem.id,
        town_id:extraItem.town_id,
        city_id:extraItem.city_id,
        state_id:extraItem.state_id,
        preferred_language_id:extraItem.preferred_language_id,
        gender_type_id:extraItem.gender_type_id,
        age_group_id:extraItem.age_group_id,
        cust_type_id:extraItem.cust_type_id
      })
      setSaveType("update");
    }
  }, [state]);

  const custInfoHandler = async (event, operation) => {
    // event.preventDefault();
    try {
      console.log(JSON.stringify(custInfo))
      console.log("extraCustInfo: ",(extraCustInfo))
      let sendingData = {};
      sendingData.name = custInfo.name.trim().toLowerCase();
      sendingData.phone_number = custInfo.phone_number.trim();
      sendingData.street_address = custInfo.street_address.trim();
      sendingData.town_id = extraCustInfo.town_id;
      sendingData.city_id = extraCustInfo.city_id;
      sendingData.state_id = extraCustInfo.state_id;
      sendingData.preferred_language_id = extraCustInfo.preferred_language_id;
      sendingData.marketing_consent = custInfo.marketing_consent;
      sendingData.communication_preference = custInfo.communication_preference;
      sendingData.gender_id = extraCustInfo.gender_id;
      sendingData.age_group_id = extraCustInfo.age_group_id;
      sendingData.dob = custInfo.dob;
      sendingData.anniversary = custInfo.anniversary;
      sendingData.email = custInfo.email.trim();
      sendingData.cust_type_id = extraCustInfo.cust_type_id;
      sendingData.notes = custInfo.notes.trim();
      console.log("printing sendingData: ",JSON.stringify(sendingData))
      if (operation === "save") {
        const response = await fetch("http://localhost:5000/customers/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sendingData),
        });
        if (response.ok) {
          const result = await response.json();
          if (props.from === "newInvoice") {
            props.setCustId(result.id);
            props.setCustPhoneNo(custInfo.phone_number);
            props.setCustName(custInfo.name);
            props.backBtnRef.current.focus();
          }
        } else {
          console.log("Error creating customer account: ", response.status);
        }
      } else if (operation === "update") {
        sendingData.loyalty_points = custInfo.loyalty_points;

        console.log("i'm here waiting: ")
        const response = await fetch(
          `http://localhost:5000/customers/update/${extraCustInfo.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              //auth here
            },
            body: JSON.stringify({"modifiedFields":(sendingData)})
          }
        );
        if (response.ok) {
          const result = await response.json();
          if (props.from === "NewInvoice") {
            props.setCustId(result.id);
            props.setCustPhoneNo(custInfo.phone_number);
            props.setCustName(custInfo.name);
            props.backBtnRef.current.focus();
          }
        } else {
          console.log("Error creating customer account: ", response.status);
        }
      }
    } catch (err) {
      console.log("test", `Error occucyan in EditaddCustaccn.jsx,${err}`);
    }
  };

  return (
    <div className="border-box w-3/4 flex flex-col items-center mx-auto">
      <h1 className="text-3xl font-bold underline">New Customer Account</h1>
      <div className="p-8 flex flex-col bg-cyan-50 rounded-xl max-h-[450px] overflow-y-auto max-w-full overflow-x-auto p-2">
        <div className="flex items-start h-28 max-w-full">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold">Search</h1>
            <div className="flex">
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
            </div>
          </div>
          <div className="w-3/4 mx-auto mt-2 relative">
            <div className="absolute top-0 left-0 w-full">
              <input
              ref={searchInputRef}
                className="border-2 border-cyan-100 text-sm p-1 w-full"
                value={searchBarValue}
                onChange={(e) => {
                  handleInputChange(e);
                  setSearchBarValue(e.currentTarget.value);
                }}
                onFocus={() => setSearchFieldName("searchBar")}
                type={searchType === "byName" ? "text" : "tel"}
                onKeyDown={(e) => handleResultListKeyPress(e)}
              />
              {searchFieldName === "searchBar" &&
                showSuggestions &&
                searchResults.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={(e) => handleSelectItem(e, item)}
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
        <form
          onSubmit={(e) => custInfoHandler(e, saveType)}
          className="grid grid-cols-3 gap-3 text-md"
        >
          <div className="flex w-full">
            <label htmlFor="customerName" className="w-1/3">
              Name
            </label>
            <input
              id="customerName"
              type="text"
              className="w-2/4 px-1 border-2 border-cyan-500"
              autoComplete="true"
              required
              maxLength={50}
              value={custInfo.name}
              onChange={(e) =>
                setCustInfo({ ...custInfo, name: e.currentTarget.value })
              }
            />
          </div>
          <div className="flex w-full">
            <label htmlFor="phoneNumber" className="w-1/3">
              Phone No.
            </label>
            <input
              id="phoneNumber"
              type="tel"
              className="w-2/4 px-1  border-2 border-cyan-500"
              required
              maxLength={10}
              minLength={10}
              value={custInfo.phone_number}
              onChange={(e) =>
                setCustInfo({
                  ...custInfo,
                  phone_number: e.currentTarget.value,
                })
              }
            />
          </div>
          <div className="flex w-full">
            <label htmlFor="streetAddress" className="w-1/3">
              Street Addr.
            </label>
            <input
              id="streetAddress"
              type="text"
              className="w-2/4 px-1  border-2 border-cyan-500"
              autoComplete="true"
              maxLength={50}
              value={custInfo.street_address}
              onChange={(e) =>
                setCustInfo({
                  ...custInfo,
                  street_address: e.currentTarget.value,
                })
              }
            />
          </div>
          <div className="flex w-full">
            <label htmlFor="town" className="w-1/3">
              Town
            </label>
            <div className="relative w-2/4 z-[3]">
              <div className="flex flex-col absolute top-0 left-0 w-full">
                <input
                  id="town"
                  type="text"
                  className="w-full px-1  border-2 border-cyan-500"
                  autoComplete="true"
                  maxLength={50}
                  value={custInfo.town}
                  onChange={(e) => {
                    setCustInfo({ ...custInfo, town: e.currentTarget.value });
                    setSearchValue(e.currentTarget.value);
                  }}
                  onFocus={() => setSearchFieldName("town")}
                  onKeyDown={(e) => handleSearchSelectItem(e)}
                />
                {searchFieldName === "town" &&
                  showSuggestions &&
                  searchResults.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                        onKeyDown={(e) => handleSearchSelectItem(e, item)}
                        onClick={() => {
                          setCustInfo({ ...custInfo, town: item.name });
                          setExtraCustInfo({
                            ...extraCustInfo,
                            town_id: item.id,
                          });
                          setSearchValue("");
                          setShowSuggestions(false);
                        }}
                        tabIndex={0}
                      >
                        <span className="w-1/3">{item.name}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="city" className="w-1/3">
              City
            </label>
            <div className="relative w-2/4 z-[2]">
              <div className="flex flex-col absolute top-0 left-0 w-full">
                <input
                  id="city"
                  type="text"
                  className="w-full px-1  border-2 border-cyan-500"
                  autoComplete="true"
                  maxLength={50}
                  value={custInfo.city}
                  onChange={(e) => {
                    setCustInfo({ ...custInfo, city: e.currentTarget.value });
                    setSearchValue(e.currentTarget.value);
                  }}
                  onFocus={() => setSearchFieldName("city")}
                  onKeyDown={(e) => handleSearchSelectItem(e)}
                />
                {searchFieldName === "city" &&
                  showSuggestions &&
                  searchResults.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                        onKeyDown={(e) => handleSearchSelectItem(e, item)}
                        onClick={() => {
                          setCustInfo({ ...custInfo, city: item.name });
                          setExtraCustInfo({
                            ...extraCustInfo,
                            city_id: item.id,
                          });
                          setSearchValue("");
                          setShowSuggestions(false);
                        }}
                        tabIndex={0}
                      >
                        <span className="w-1/3">{item.name}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="state" className="w-1/3">
              State
            </label>
            <div className="relative w-2/4 z-[2]">
            <div className="flex flex-col absolute top-0 left-0 w-full">
            <input
              id="state"
              type="text"
              className="w-full px-1  border-2 border-cyan-500"
              autoComplete="true"
              maxLength={50}
              value={custInfo.state}
              onChange={(e) =>
                {setCustInfo({ ...custInfo, state: e.currentTarget.value })
                setSearchValue(e.currentTarget.value);
              }}
              onFocus={() => setSearchFieldName("state")}
              onKeyDown={(e) => handleSearchSelectItem(e)}
            />
            {searchFieldName === "state" &&
              showSuggestions &&
              searchResults.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                    onKeyDown={(e) => handleSearchSelectItem(e, item)}
                    onClick={() => {
                      setCustInfo({ ...custInfo, state: item.name });
                      setExtraCustInfo({
                        ...extraCustInfo,
                        state_id: item.id,
                      });
                      setSearchValue("");
                      setShowSuggestions(false);
                    }}
                    tabIndex={0}
                  >
                    <span className="w-1/3">{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="preferred_language" className="w-1/3">
              Pref. Lang.
            </label>
            <div className="relative w-2/4 z-[2]">
            <div className="flex flex-col absolute top-0 left-0 w-full">
            <input
              id="preferred_language"
              type="text"
              className="w-full px-1  border-2 border-cyan-500"
              autoComplete="true"
              maxLength={50}
              value={custInfo.preferred_language}
              onChange={(e) =>
                {setCustInfo({
                  ...custInfo,
                  preferred_language: e.currentTarget.value,
                })
                setSearchValue(e.currentTarget.value);
              }}
              onFocus={() => setSearchFieldName("preferred_language")}
              onKeyDown={(e) => handleSearchSelectItem(e)}
            />
            {searchFieldName === "preferred_language" &&
              showSuggestions &&
              searchResults.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                    onKeyDown={(e) => handleSearchSelectItem(e, item)}
                    onClick={() => {
                      setCustInfo({ ...custInfo, preferred_language: item.name });
                      setExtraCustInfo({
                        ...extraCustInfo,
                        preferred_language_id: item.id,
                      });
                      setSearchValue("");
                      setShowSuggestions(false);
                    }}
                    tabIndex={0}
                  >
                    <span className="w-1/3">{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="marketing_consent" className="w-1/3">
              Markt. Cons.
            </label>
            <select
              id="marketing_consent"
              type="text"
              className="w-2/4 px-1  border-2 border-cyan-500"
              autoComplete="true"
              maxLength={50}
              value={custInfo.marketing_consent}
              onChange={(e) =>
                setCustInfo({
                  ...custInfo,
                  marketing_consent: e.currentTarget.value,
                })
              }
            >
              <option value={'no'}>No</option>
              <option value={'yes'}>Yes</option>
            </select>
          </div>
          <div className="flex w-full">
            <label htmlFor="communication_preference" className="w-1/3">
              Comm. Pref.
            </label>
            <select
              id="communication_preference"
              type="text"
              className="w-2/4 px-1  border-2 border-cyan-500"
              // autoComplete="true"
              // maxLength={50}
              value={custInfo.communication_preference}
              onChange={(e) =>
                setCustInfo({
                  ...custInfo,
                  communication_preference: e.currentTarget.value,
                })
              }
            >
              <option value={'whatsapp'}>WhatsApp</option>
              <option value={'email'}>E-Mail</option>
              <option value={'sms'}>SMS</option>
              <option value={'all'}>All</option>
            </select>
          </div>
          <div className="flex w-full">
            <label htmlFor="gender" className="w-1/3">
              Gender
            </label>
            <div className="relative w-2/4 z-[1]">
            <div className="flex flex-col absolute top-0 left-0 w-full">
            <input
              id="gender"
              value={custInfo.gender}
              className="w-full px-1  border-2 border-cyan-500"
              autoComplete="true"
              onChange={(e) =>
                {setCustInfo({ ...custInfo, gender: e.currentTarget.value })
                setSearchValue(e.currentTarget.value);
              }}
              onFocus={() => setSearchFieldName("gender")}
              onKeyDown={(e) => handleSearchSelectItem(e)}
            />
            {searchFieldName === "gender" &&
              showSuggestions &&
              searchResults.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                    onKeyDown={(e) => handleSearchSelectItem(e, item)}
                    onClick={() => {
                      setCustInfo({ ...custInfo, gender: item.name });
                      setExtraCustInfo({
                        ...extraCustInfo,
                        gender_type_id: item.id,
                      });
                      setSearchValue("");
                      setShowSuggestions(false);
                    }}
                    tabIndex={0}
                  >
                    <span className="w-1/3">{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="ageGroup" className="w-1/3">
              Age Group
            </label>
            <div className="relative w-2/4 z-[1]">
            <div className="flex flex-col absolute top-0 left-0 w-full">
            <input
              id="ageGroup"
              value={custInfo.age_group}
              className="w-full px-1  border-2 border-cyan-500"
              autoComplete="true"
              onChange={(e) =>
                {setCustInfo({ ...custInfo, age_group: e.currentTarget.value })
                setSearchValue(e.currentTarget.value);
              }}
              onFocus={() => setSearchFieldName("age_group")}
              onKeyDown={(e) => handleSearchSelectItem(e)}
            />
            {searchFieldName === "age_group" &&
              showSuggestions &&
              searchResults.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                    onKeyDown={(e) => handleSearchSelectItem(e, item)}
                    onClick={() => {
                      setCustInfo({ ...custInfo, age_group: item.name });
                      setExtraCustInfo({
                        ...extraCustInfo,
                        age_group_id: item.id,
                      });
                      setSearchValue("");
                      setShowSuggestions(false);
                    }}
                    tabIndex={0}
                  >
                    <span className="w-1/3">{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
          </div>
          <div className="flex w-full">
            <label htmlFor="dob" className="w-1/3">
              DoB
            </label>
            <input
              id="dob"
              type="date"
              className="w-2/4 px-1  border-2 border-cyan-500"
              value={custInfo.dob}
              onChange={(e) =>
                setCustInfo({ ...custInfo, dob: e.currentTarget.value })
              }
            />
          </div>
          <div className="flex w-full">
            <label htmlFor="anniversary" className="w-1/3">
              Anniv.
            </label>
            <input
              id="anniversary"
              type="date"
              value={custInfo.anniversary}
              className="w-2/4 px-1  border-2 border-cyan-500"
              onChange={(e) =>
                setCustInfo({ ...custInfo, anniversary: e.currentTarget.value })
              }
            />
          </div>
          <div className="flex w-full">
            <label htmlFor="emailId" className="w-1/3">
              Email Id
            </label>
            <input
              id="emailId"
              type="email"
              value={custInfo.email}
              className="w-2/4 px-1  border-2 border-cyan-500"
              autoComplete="true"
              onChange={(e) =>
                setCustInfo({ ...custInfo, email: e.currentTarget.value })
              }
            />
          </div>

          <div className="flex w-full">
            <label htmlFor="customerType" className="w-1/3">
              Cust. Type
            </label>
            <div className="relative w-2/4 z-[1]">
            <div className="flex flex-col absolute top-0 left-0 w-full">
            <input
              id="customerType"
              type="text"
              value={custInfo.customer_type}
              className="w-full px-1  border-2 border-cyan-500"
              autoComplete="true"
              onChange={(e) => {
                setCustInfo({
                  ...custInfo,
                  customer_type: e.currentTarget.value,
                });
                setSearchValue(e.currentTarget.value);
              }}
              onFocus={() => setSearchFieldName("cust_type")}
              onKeyDown={(e) => handleSearchSelectItem(e)}
            />
            {searchFieldName === "cust_type" &&
              showSuggestions &&
              searchResults.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-row justify-start px-1 pt-1 bg-white text-sm"
                    onKeyDown={(e) => handleSearchSelectItem(e, item)}
                    onClick={() => {
                      setCustInfo({ ...custInfo, customer_type: item.name });
                      setExtraCustInfo({
                        ...extraCustInfo,
                        cust_type_id: item.id,
                      });
                      setSearchValue("");
                      setShowSuggestions(false);
                    }}
                    tabIndex={0}
                  >
                    <span className="w-1/3">{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
          </div>
          {/*
          <option value={''}>Select State</option>
          <option value={'01-JAMMU AND KASHMIR'}>01-JAMMU AND KASHMIR</option>
            <option value={'02-HIMACHAL'}>02-HIMACHAL PRADESH</option>
            <option value={'03-PUNJAB'}>03-PUNJAB</option>
            <option value={'04-CHANDIGARH'}>04-CHANDIGARH</option>
            <option value={'05-UTTARAKHAND'}>05-UTTARAKHAND</option>
            <option value={'06-HARYANA'}>06-HARYANA</option>
            <option value={'07-DELHI'}>07-DELHI</option>
            <option value={'08-RAJASTHAN'}>08-RAJASTHAN</option>
            <option value={'09-UTTAR PRADESH'}>09-UTTAR PRADESH</option>
            <option value={'10-BIHAR'}>10-BIHAR</option>
            <option value={'11-SIKKIM'}>11-SIKKIM</option>
            <option value={'12-ARUNACHAL PRADESH'}>12-ARUNACHAL PRADESH</option>
            <option value={'13-NAGALAND'}>13-NAGALAND</option>
            <option value={'14-MANIPUR'}>14-MANIPUR</option>
            <option value={'15-MIZORAM'}>15-MIZORAM</option>
            <option value={'16-TRIPURA'}>16-TRIPURA</option>
            <option value={'17-MEGHALAYA'}>17-MEGHALAYA</option>
            <option value={'18-ASSAM'}>18-ASSAM</option>
            <option value={'19-WEST BENGAL'}>19-WEST BENGAL</option>

            <option value={'20-JHARKHAND'}>20-JHARKHAND</option>
            <option value={'21-ODISHA'}>21-ODISHA</option>
            <option value={'22-CHATTISGARH'}>22-CHATTISGARH</option>
            <option value={'23-MADHYA PRADESH'}>23-MADHYA PRADESH</option>
            <option value={'24-GUJARAT'}>24-GUJARAT</option>
            <option value={'26-DADRA AND NAGAR HAVELI AND DAMAN AND DIU'}>
              26-DADRA AND NAGAR HAVELI AND DAMAN AND DIU
            </option>
            <option value={'27-MAHARASHTRA'}>27-MAHARASHTRA</option>
            <option value={'29-KARNATAKA'}>29-KARNATAKA</option>

            <option value={'30-GOA'}>30-GOA</option>
            <option value={'31-LAKSHADWEEP'}>31-LAKSHADWEEP</option>
            <option value={'32-KERELA'}>32-KERELA</option>
            <option value={'33-TAMIL NADU'}>33-TAMIL NADU</option>
            <option value={'34-PUDUCHERRY'}>34-PUDUCHERRY</option>
            <option value={'35-ANDAMAN AND NICOBAR ISLANDS'}>35-ANDAMAN AND NICOBAR ISLANDS</option>
            <option value={'36-TELANGANA'}>36-TELANGANA</option>
            <option value={'37-ANDHRA PRADESH'}>37-ANDHRA PRADESH</option>
            <option value={'38-LADAKH'}>38-LADAKH</option>
            <option value={'97-OTHER TERRITORY'}>97-OTHER TERRITORY</option>
            <option value={'99-CENTRE JURISDICTION'}>99-CENTRE JURISDICTION</option>
            </select>
            </div> */}
          <div className="flex w-full">
            <label htmlFor="notes" className="w-1/3">
              Notes
            </label>
            <textarea
              id="notes"
              value={custInfo.notes}
              className="w-2/4 px-1 min-h-16 max-h-16 border-2 border-cyan-500"
              onChange={(e) =>
                setCustInfo({ ...custInfo, notes: e.currentTarget.value })
              }
            />
          </div>
         {saveType==='update' &&(          
          <div className="flex w-full">
            <label htmlFor="loyaltyPoints" className="w-1/3">
              Loyalty Pts.
            </label>
            <input
              id="loyaltyPoints"
              type="text"
              value={custInfo.loyalty_points}
              className="w-2/4 px-1 h-8 border-2 border-cyan-500"
              autoComplete="true"
              onChange={(e) => {
                setCustInfo({
                  ...custInfo,
                  loyalty_points: e.currentTarget.value,
                });
              }}
            />
          </div>
          )}
        </form>
      </div>
      <div>
        <button
          onClick={(e)=>custInfoHandler(e,saveType)}
          className="mx-auto col-span-1 m-2 p-2 rounded-xl text-cyan-500 bg-white focus:bg-cyan-500  hover:bg-cyan-500 focus:text-white hover:text-white border-2 border-cyan-500 focus:border-white hover:border-white"
          >
          {saveType.charAt(0).toUpperCase() + saveType.slice(1)}
        </button>
      </div>
    </div>
  );
}

export default EditaddCustaccn;
