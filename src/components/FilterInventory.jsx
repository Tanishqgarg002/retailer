import { useEffect, useRef, useState } from "react";
import useApi from "./CustomHttpClient";
import { debounce, filter } from "lodash";

function FilterInventory() {
  const api = useApi();
  const [filterFieldType, setFilterFieldType] = useState("");
  const [searchResults, setSearchResults] = useState([
    { name: "gliders" },
    { name: "bata" },
    { name: "tennis" },
    { name: "skool boy" },
    { name: "healers" },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedSkus, setSelectedSkus] = useState([]);
  const [selectedProductNames, setSelectedProductNames] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedAgeGroups, setSelectedAgeGroups] = useState([]);
  const [selectedSeasons, setSelectedSeasons] = useState([]);
  const [selectedSoleMaterials, setSelectedSoleMaterials] = useState([]);
  const [selectedUpperMaterials, setSelectedUpperMaterials] = useState([]);
  const [selectedWeightTypes, setSelectedWeightTypes] = useState([]);
  const [selectedHeelHeights, setSelectedHeelHeights] = useState([]);
  const [selectedGender, setSelectedGender] = useState([]);
  const [selectedClosureTypes, setSelectedClosureTypes] = useState([]);
  const [selectedToeShapes, setSelectedToeShapes] = useState([]);
  const [itemIsActive, setItemIsActive] = useState("true");
  // const [itemStorageType, setStorageType] = useState("");
  const [itemQuantityRange, setItemQuantityRange] = useState({
    start: null,
    end: null,
  });
  const [itemCostPriceRange, setItemCostPriceRange] = useState({
    start: null,
    end: null,
  });
  const [itemSellingPriceRange, setItemSellingPriceRange] = useState({
    start: null,
    end: null,
  });
  const [itemLastSoldDateRange, setItemLastSoldDateRange] = useState({
    start: null,
    end: null,
  });
  const [itemDaysInStockRange, setItemDaysInStockRange] = useState({
    start: null,
    end: null,
  });
  const [itemSoldQuantityRange, setItemSoldQuantityRange] = useState({
    start: null,
    end: null,
  });
  const [itemReturnedQuantityRange, setItemReturnedQuantityRange] = useState({
    start: null,
    end: null,
  });
  const [itemLowStockThresholdRange, setItemLowStockThresholdRange] = useState({
    start: null,
    end: null,
  });
  const [itemLeadTimeToRestockRange, setItemLeadTimeToRestockRange] = useState({
    start: null,
    end: null,
  });
  const [itemReorderLevelRange, setItemReorderLevelRange] = useState({
    start: null,
    end: null,
  });
  const [itemReorderQuantityRange, setItemReorderQuantityRange] = useState({
    start: null,
    end: null,
  });
  // const [itemDemandForecastRange, setItemDemandForecastRange] = useState({
  //   start: null,
  //   end: null,
  // });
  const [filterResults, setFilterResults] = useState([]);

  const handleSelectItem = (item) => {
    if (filterFieldType === "itemSkus") {
      let check = false;
      selectedSkus.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedSkus];
      temp.push(item);
      setSelectedSkus(temp);
    } else if (filterFieldType === "itemProductNames") {
      let check = false;
      selectedProductNames.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedProductNames];
      temp.push(item);
      setSelectedProductNames(temp);
    } else if (filterFieldType === "itemSizes") {
      let check = false;
      selectedSizes.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedSizes];
      temp.push(item);
      setSelectedSizes(temp);
    } else if (filterFieldType === "itemColors") {
      let check = false;
      selectedColors.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedColors];
      temp.push(item);
      setSelectedColors(temp);
    } else if (filterFieldType === "itemBrands") {
      let check = false;
      selectedBrands.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedBrands];
      temp.push(item);
      setSelectedBrands(temp);
    } else if (filterFieldType === "itemCategories") {
      let check = false;
      selectedCategories.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedCategories];
      temp.push(item);
      setSelectedCategories(temp);
    } else if (filterFieldType === "itemStyles") {
      let check = false;
      selectedStyles.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedStyles];
      temp.push(item);
      setSelectedStyles(temp);
    } else if (filterFieldType === "itemAgeGroups") {
      let check = false;
      selectedAgeGroups.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedAgeGroups];
      temp.push(item);
      setSelectedAgeGroups(temp);
    } else if (filterFieldType === "itemSeasons") {
      let check = false;
      selectedSeasons.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedSeasons];
      temp.push(item);
      setSelectedSeasons(temp);
    } else if (filterFieldType === "itemSoleMaterials") {
      let check = false;
      selectedSoleMaterials.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedSoleMaterials];
      temp.push(item);
      setSelectedSoleMaterials(temp);
    } else if (filterFieldType === "itemUpperMaterials") {
      let check = false;
      selectedUpperMaterials.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedUpperMaterials];
      temp.push(item);
      setSelectedUpperMaterials(temp);
    } else if (filterFieldType === "itemWeightTypes") {
      let check = false;
      selectedWeightTypes.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedWeightTypes];
      temp.push(item);
      setSelectedWeightTypes(temp);
    } else if (filterFieldType === "itemHeelHeights") {
      let check = false;
      selectedHeelHeights.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedHeelHeights];
      temp.push(item);
      setSelectedHeelHeights(temp);
    } else if (filterFieldType === "itemGenderTypes") {
      let check = false;
      selectedGender.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedGender];
      temp.push(item);
      setSelectedGender(temp);
    } else if (filterFieldType === "itemClosureTypes") {
      let check = false;
      selectedClosureTypes.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedClosureTypes];
      temp.push(item);
      setSelectedClosureTypes(temp);
    } else if (filterFieldType === "itemToeShapes") {
      let check = false;
      selectedToeShapes.forEach((it) => {
        if (it.id === item.id) {
          check = true;
          return;
        }
      });
      if (check) {
        return;
      }
      const temp = [...selectedToeShapes];
      temp.push(item);
      setSelectedToeShapes(temp);
    }
  };

  const handleSearchSelectItem = (event, item) => {
    event.preventDefault();
    if (event.key === "Enter") {
      handleSelectItem(item);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      handleResultListKeyPress(event);
    }
  };

  const handleResultListKeyPress = (event) => {
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        const nextItem = event.target.nextElementSibling;
        if (nextItem) {
          event.target.classList.remove("border-1");
          nextItem.classList.add("border-1");
          nextItem.focus();
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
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
    const fetchSuggestions = async (value) => {
      if (value.length >= 3) {
        try {
          let url = "";
          if (filterFieldType === "itemSkus") {
            url = `http://localhost:5000/stock_items/sku?sku=${value}`;
          } else if (filterFieldType === "itemProductNames") {
            url = `http://localhost:5000/products/product_name?product_name=${value}`;
          } else if (filterFieldType === "itemSizes") {
            url = `http://localhost:5000/stock_items/size_names?size_name=${value}`;
          } else if (filterFieldType === "itemColors") {
            url = `http://localhost:5000/stock_items/color_names?color_name=${value}`;
          } else if (filterFieldType === "itemBrands") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=brands&name=${value}`;
          } else if (filterFieldType === "itemCategories") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=categories&name=${value}`;
          } else if (filterFieldType === "itemStyles") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=styles&name=${value}`;
          } else if (filterFieldType === "itemAgeGroups") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=age_groups&name=${value}`;
          } else if (filterFieldType === "itemSeasons") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=seasons&name=${value}`;
          } else if (filterFieldType === "itemSoleMaterials") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=sole_materials&name=${value}`;
          } else if (filterFieldType === "itemUpperMaterials") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=upper_materials&name=${value}`;
          } else if (filterFieldType === "itemWeightTypes") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=weight_types&name=${value}`;
          } else if (filterFieldType === "itemHeelHeights") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=heel_heights&name=${value}`;
          } else if (filterFieldType === "itemGenderTypes") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=gender_types&name=${value}`;
          } else if (filterFieldType === "itemClosureTypes") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=closure_types&name=${value}`;
          } else if (filterFieldType === "itemToeShapes") {
            url = `http://localhost:5000/attribute_tables/search_name?tableName=toe_shapes&name=${value}`;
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
    const debouncedFetch = debounce(fetchSuggestions, 300);

    debouncedFetch(searchValue);
  }, [searchValue]);

  const containerRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
  }, [containerRef]);

  const applyFilterButtonHandler = async (e) => {
    e.preventDefault();
    console.log(
      "selectedSkus: ",
      JSON.stringify(selectedSkus),
      " selectedProdN: ",
      JSON.stringify(selectedProductNames),
      " selectedSizes: ",
      JSON.stringify(selectedSizes),
      " selectedColors: ",
      JSON.stringify(selectedColors),
      " Quantity: ",
      JSON.stringify(itemQuantityRange),
      " cost Price: ",
      JSON.stringify(itemCostPriceRange),
      " selectedBrands: ",
      JSON.stringify(selectedBrands),
      " selling Price: ",
      JSON.stringify(itemSellingPriceRange),
      " last sold date: ",
      JSON.stringify(itemLastSoldDateRange),
      " categories: ",
      JSON.stringify(selectedCategories),
      " styles: ",
      JSON.stringify(selectedStyles),
      " age groups: ",
      JSON.stringify(selectedAgeGroups),
      " seasons: ",
      JSON.stringify(selectedSeasons),
      " sole materials: ",
      JSON.stringify(selectedSoleMaterials),
      " upper materials: ",
      JSON.stringify(selectedUpperMaterials),
      " Weight Types: ",
      JSON.stringify(selectedWeightTypes),
      " Heel Heights: ",
      JSON.stringify(selectedHeelHeights),
      " Gender: ",
      JSON.stringify(selectedGender),
      " closure types: ",
      JSON.stringify(selectedClosureTypes),
      " toe Shapes: ",
      JSON.stringify(selectedToeShapes),
      " days in stock: ",
      JSON.stringify(itemDaysInStockRange),
      " sold Quantity: ",
      JSON.stringify(itemSoldQuantityRange),
      " returned qty: ",
      JSON.stringify(itemReturnedQuantityRange),
      " low stock thrsh: ",
      JSON.stringify(itemLowStockThresholdRange),
      " lead time restock: ",
      JSON.stringify(itemLeadTimeToRestockRange),
      " reorder level: ",
      JSON.stringify(itemReorderLevelRange),
      " reorder qty: ",
      JSON.stringify(itemReorderQuantityRange),
      " isActive: ",
      JSON.stringify(itemIsActive)
    );
    const filterData = {
      skus:
        selectedSkus.length === 0 ? null : selectedSkus.map((item) => item.id),
      productNames:
        selectedProductNames.length === 0
          ? null
          : selectedProductNames.map((item) => item.id),
      sizes:
        selectedSizes.length === 0
          ? null
          : selectedSizes.map((item) => item.id),
      colors:
        selectedColors.length === 0
          ? null
          : selectedColors.map((item) => item.id),
      currentQuantity:
        itemQuantityRange.start === null && itemQuantityRange.end === null
          ? null
          : {
              start: itemQuantityRange.start || 0,
              end: itemQuantityRange.end || 100000,
            },
      costPrice:
        itemCostPriceRange.start === null && itemCostPriceRange.end === null
          ? null
          : {
              start: itemCostPriceRange.start || 0,
              end: itemCostPriceRange.end || 100000,
            },
      brands:
        selectedBrands.length === 0
          ? null
          : selectedBrands.map((item) => item.id),
      sellingPrice:
        itemSellingPriceRange.start === null &&
        itemSellingPriceRange.end === null
          ? null
          : {
              start: itemSellingPriceRange.start || 0,
              end: itemSellingPriceRange.end || 100000,
            },
      lastSoldDate:
        itemLastSoldDateRange.start === null &&
        itemLastSoldDateRange.end === null
          ? null
          : {
              start: itemLastSoldDateRange.start || new Date(-8640000000000000),
              end: itemLastSoldDateRange.end || new Date(8640000000000000),
            },
      categories:
        selectedCategories.length === 0
          ? null
          : selectedCategories.map((item) => item.id),
      styles:
        selectedStyles.length === 0
          ? null
          : selectedStyles.map((item) => item.id),
      ageGroups:
        selectedAgeGroups.length === 0
          ? null
          : selectedAgeGroups.map((item) => item.id),
      seasons:
        selectedSeasons.length === 0
          ? null
          : selectedSeasons.map((item) => item.id),
      soleMaterials:
        selectedSoleMaterials.length === 0
          ? null
          : selectedSoleMaterials.map((item) => item.id),
      upperMaterials:
        selectedUpperMaterials.length === 0
          ? null
          : selectedUpperMaterials.map((item) => item.id),
      weightTypes:
        selectedWeightTypes.length === 0
          ? null
          : selectedWeightTypes.map((item) => item.id),
      heelHeights:
        selectedHeelHeights.length === 0
          ? null
          : selectedHeelHeights.map((item) => item.id),
      gender:
        selectedGender.length === 0
          ? null
          : selectedGender.map((item) => item.id),
      closureTypes:
        selectedClosureTypes.length === 0
          ? null
          : selectedClosureTypes.map((item) => item.id),
      toeShapes:
        selectedToeShapes.length === 0
          ? null
          : selectedToeShapes.map((item) => item.id),
      daysInStock:
        itemDaysInStockRange.start === null && itemDaysInStockRange.end === null
          ? null
          : {
              start: itemDaysInStockRange.start || 0,
              end: itemDaysInStockRange.end || 1000000000,
            },
      soldQuantity:
        itemSoldQuantityRange.start === null &&
        itemSoldQuantityRange.end === null
          ? null
          : {
              start: itemSoldQuantityRange.start || 0,
              end: itemSoldQuantityRange.end || 1000000000,
            },
      returnedQuantity:
        itemReturnedQuantityRange.start === null &&
        itemReturnedQuantityRange.end === null
          ? null
          : {
              start: itemReturnedQuantityRange.start || 0,
              end: itemReturnedQuantityRange.end || 1000000000,
            },
      lowStockThreshold:
        itemLowStockThresholdRange.start === null &&
        itemLowStockThresholdRange.end === null
          ? null
          : {
              start: itemLowStockThresholdRange.start || 0,
              end: itemLowStockThresholdRange.end || 1000000000,
            },
      leadTimeToRestock:
        itemLeadTimeToRestockRange.start === null &&
        itemLeadTimeToRestockRange.end === null
          ? null
          : {
              start: itemLeadTimeToRestockRange.start || 0,
              end: itemLeadTimeToRestockRange.end || 1000000000,
            },
      reorderLevel:
        itemReorderLevelRange.start === null &&
        itemReorderLevelRange.end === null
          ? null
          : {
              start: itemReorderLevelRange.start || 0,
              end: itemReorderLevelRange.end || 1000000000,
            },
      reorderQuantity:
        itemReorderQuantityRange.start === null &&
        itemReorderQuantityRange.end === null
          ? null
          : {
              start: itemReorderQuantityRange.start || 0,
              end: itemReorderQuantityRange.end || 1000000000,
            },
      isActive: itemIsActive,
    };
    const params=new URLSearchParams();
    if(filterData.skus){
      filterData.skus.forEach(item=>{params.append('skuIds',item)})
    }
    if(filterData.productNames){

      filterData.productNames.forEach(item=>{params.append('productNames',item)})
    }
    if(filterData.sizes){

      filterData.sizes.forEach(item=>{params.append('sizeIds',item)})
    }
    if(filterData.colors){

      filterData.colors.forEach(item=>{params.append('colorIds',item)})
    }
    if(filterData.currentQuantity){
      params.append('minCurrentQuantity',filterData.currentQuantity.start)
      params.append('maxCurrentQuantity',filterData.currentQuantity.end)
    }
    if(filterData.costPrice){
      params.append('minCostPrice',filterData.costPrice.start)
      params.append('maxCostPrice',filterData.costPrice.end)
    }
    if(filterData.brands){
      filterData.brands.forEach(item=>params.append('brandIds',item))
    }
    if(filterData.sellingPrice){
      params.append('minSellingPrice',filterData.sellingPrice.start)
      params.append('maxSellingPrice',filterData.sellingPrice.end)
    }
    if(filterData.lastSoldDate){
      params.append('minLastSoldDate',filterData.lastSoldDate.start)
      params.append('maxLastSoldDate',filterData.lastSoldDate.end)
    }
    if(filterData.categories){
      filterData.categories.forEach(item=>params.append('categoryIds',item))
    }
    if(filterData.styles){
      filterData.styles.forEach(item=>params.append('styleIds',item))
    }
    if(filterData.ageGroups){
      filterData.ageGroups.forEach(item=>params.append('ageGroupIds',item))
    }
    if(filterData.seasons){
      filterData.seasons.forEach(item=>params.append('seasonIds',item))
    }
    if(filterData.soleMaterials){
      filterData.soleMaterials.forEach(item=>params.append('soleMaterialIds',item))
    }
    if(filterData.upperMaterials){
      filterData.upperMaterials.forEach(item=>params.append('upperMaterialIds',item))
    }
    if(filterData.weightTypes){
      filterData.weightTypes.forEach(item=>params.append('weightTypeIds',item))
    }
    if(filterData.heelHeights){
      filterData.heelHeights.forEach(item=>params.append('heelHeightIds',item))
    }
    if(filterData.gender){
      filterData.gender.forEach(item=>params.append('genderIds',item))
    }
    if(filterData.closureTypes){
      filterData.closureTypes.forEach(item=>params.append('closureTypeIds',item))
    }
    if(filterData.toeShapes){
      filterData.toeShapes.forEach(item=>params.append('toeShapeIds',item))
    }
    if(filterData.daysInStock){
      params.append('minDaysInStock',filterData.daysInStock.start)
      params.append('maxDaysInStock',filterData.daysInStock.end)
    }
    if(filterData.soldQuantity){
      params.append('minSoldQuantity',filterData.soldQuantity.start)
      params.append('maxSoldQuantity',filterData.soldQuantity.end)
    }
    if(filterData.returnedQuantity){
      params.append('minReturnedQuantity',filterData.returnedQuantity.start)
      params.append('maxReturnedQuantity',filterData.returnedQuantity.end)
    }
    if(filterData.lowStockThreshold){
      params.append('minLowStockThreshold',filterData.lowStockThreshold.start)
      params.append('maxLowStockThreshold',filterData.lowStockThreshold.end)
    }
    if(filterData.leadTimeToRestock){
      params.append('minLeadTimeToRestock',filterData.leadTimeToRestock.start)
      params.append('maxLeadTimeToRestock',filterData.leadTimeToRestock.end)
    }
    if(filterData.reorderLevel){
      params.append('minReorderLevel',filterData.reorderLevel.start)
      params.append('maxReorderLevel',filterData.reorderLevel.end)
    }
    if(filterData.reorderQuantity){
      params.append('minReorderQuantity',filterData.reorderQuantity.start)
      params.append('maxReorderQuantity',filterData.reorderQuantity.end)
    }
    params.append('isActive',filterData.isActive)
    try{
      const response=await api.get(`
          http://localhost:5000/inventory/filter?
          ${params.toString()}&
          storeId=${localStorage.getItem('storeId')}
        `)
        if(response.ok){
          const data=await response.json()
          setFilterResults(data)
        }
        else{
          console.log('error fetching filter results: ',response.status)
        }
    }
    catch(error){
      console.log('error fetching filter results ',error)
    }
  };

  return (
    <div className="flex w-full">
      <div className="flex flex-col w-1/3 items-center">
        <h1>Filters</h1>
        <div className="flex flex-col w-full max-h-[470px] overflow-y-auto items-center">
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemSkus">
              SKUs
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-black"
              ref={filterFieldType === "itemSkus" ? containerRef : null}
            >
              <input
                id="itemSkus"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => {
                  setFilterFieldType("itemSkus");
                }}
              />
              {filterFieldType === "itemSkus" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.sku}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedSkus.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.sku}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedSkus(
                          selectedSkus.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemProductNames">
              Product Names
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemProductNames" ? containerRef : null}
            >
              <input
                id="itemProductNames"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemProductNames")}
              />
              {filterFieldType === "itemProductNames" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedProductNames.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedProductNames(
                          selectedProductNames.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemSizes">
              Sizes
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemSizes" ? containerRef : null}
            >
              <input
                id="itemSizes"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemSizes")}
              />
              {filterFieldType === "itemSizes" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedSizes.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedSizes(
                          selectedSizes.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemColors">
              Colors
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemColors" ? containerRef : null}
            >
              <input
                id="itemColors"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemColors")}
              />
              {filterFieldType === "itemColors" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedColors.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedColors(
                          selectedColors.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemQuantityRange">
              Quantity
            </label>
            <div className="flex w-2/4" id="itemQuantityRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemQuantityRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemQuantityRange.start}
                  onChange={(e) => {
                    setItemQuantityRange({
                      ...itemQuantityRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemQuantityRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemQuantityRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemQuantityRange.end}
                  onChange={(e) => {
                    setItemQuantityRange({
                      ...itemQuantityRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemQuantityRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemCostPriceRange">
              Cost Price
            </label>
            <div className="flex w-2/4" id="itemCostPriceRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemCostPriceRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemCostPriceRange.start}
                  onChange={(e) => {
                    setItemCostPriceRange({
                      ...itemCostPriceRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemCostPriceRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemCostPriceRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemCostPriceRange.end}
                  onChange={(e) => {
                    setItemCostPriceRange({
                      ...itemCostPriceRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemCostPriceRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemBrands">
              Brands
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemBrands" ? containerRef : null}
            >
              <input
                id="itemBrands"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemBrands")}
              />
              {filterFieldType === "itemBrands" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedBrands.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedBrands(
                          selectedBrands.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemSellingPriceRange">
              Selling Price
            </label>
            <div className="flex w-2/4" id="itemSellingPriceRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemSellingPriceRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemSellingPriceRange.start}
                  onChange={(e) => {
                    setItemSellingPriceRange({
                      ...itemSellingPriceRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemSellingPriceRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemSellingPriceRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemSellingPriceRange.end}
                  onChange={(e) => {
                    setItemSellingPriceRange({
                      ...itemSellingPriceRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemSellingPriceRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemLastSoldDateRange">
              Last Sold Date
            </label>
            <div className="flex w-2/4" id="itemLastSoldDateRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemLastSoldDateRangeMin">
                  Min
                </label>
                <input
                  type="date"
                  value={itemLastSoldDateRange.start}
                  onChange={(e) => {
                    setItemLastSoldDateRange({
                      ...itemLastSoldDateRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemLastSoldDateRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemLastSoldDateRangeMax">
                  Max
                </label>
                <input
                  type="date"
                  value={itemLastSoldDateRange.end}
                  onChange={(e) => {
                    setItemLastSoldDateRange({
                      ...itemLastSoldDateRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemLastSoldDateRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemCategories">
              Categories
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemCategories" ? containerRef : null}
            >
              <input
                id="itemCategories"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemCategories")}
              />
              {filterFieldType === "itemCategories" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedCategories.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedCategories(
                          selectedCategories.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemStyles">
              Styles
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemStyles" ? containerRef : null}
            >
              <input
                id="itemStyles"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemStyles")}
              />
              {filterFieldType === "itemStyles" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedStyles.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedStyles(
                          selectedStyles.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemAgeGroups">
              Age Groups
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemAgeGroups" ? containerRef : null}
            >
              <input
                id="itemAgeGroups"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemAgeGroups")}
              />
              {filterFieldType === "itemAgeGroups" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedAgeGroups.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedAgeGroups(
                          selectedAgeGroups.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemSeasons">
              Seasons
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemSeasons" ? containerRef : null}
            >
              <input
                id="itemSeasons"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemSeasons")}
              />
              {filterFieldType === "itemSeasons" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedSeasons.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedSeasons(
                          selectedSeasons.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemSoleMaterials">
              Sole Materials
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={
                filterFieldType === "itemSoleMaterials" ? containerRef : null
              }
            >
              <input
                id="itemSoleMaterials"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemSoleMaterials")}
              />
              {filterFieldType === "itemSoleMaterials" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedSoleMaterials.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedSoleMaterials(
                          selectedSoleMaterials.filter(
                            (_, idx) => idx !== index
                          )
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemUpperMaterials">
              Upper Materials
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={
                filterFieldType === "itemUpperMaterials" ? containerRef : null
              }
            >
              <input
                id="itemUpperMaterials"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemUpperMaterials")}
              />
              {filterFieldType === "itemUpperMaterials" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedUpperMaterials.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedUpperMaterials(
                          selectedUpperMaterials.filter(
                            (_, idx) => idx !== index
                          )
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemWeightTypes">
              Weight Types
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemWeightTypes" ? containerRef : null}
            >
              <input
                id="itemWeightTypes"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemWeightTypes")}
              />
              {filterFieldType === "itemWeightTypes" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedWeightTypes.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedWeightTypes(
                          selectedWeightTypes.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemHeelHeights">
              Heel Heights
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemHeelHeights" ? containerRef : null}
            >
              <input
                id="itemHeelHeights"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemHeelHeights")}
              />
              {filterFieldType === "itemHeelHeights" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedHeelHeights.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedHeelHeights(
                          selectedHeelHeights.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemGenderTypes">
              Gender
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemGenderTypes" ? containerRef : null}
            >
              <input
                id="itemGenderTypes"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemGenderTypes")}
              />
              {filterFieldType === "itemGenderTypes" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedGender.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedGender(
                          selectedGender.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemClosureTypes">
              Closure Types
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemClosureTypes" ? containerRef : null}
            >
              <input
                id="itemClosureTypes"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemClosureTypes")}
              />
              {filterFieldType === "itemClosureTypes" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedClosureTypes.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedClosureTypes(
                          selectedClosureTypes.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full relative">
            <label className="w-1/3" htmlFor="itemToeShapes">
              Toe Shapes
            </label>
            <div
              className="w-1/3 flex flex-col absolute top-0 left-1/3 bg-white"
              ref={filterFieldType === "itemToeShapes" ? containerRef : null}
            >
              <input
                id="itemToeShapes"
                type="text"
                className="w-full border"
                onKeyDown={(e) => handleResultListKeyPress(e)}
                onChange={(e) => {
                  setSearchValue(e.currentTarget.value);
                }}
                onFocus={() => setFilterFieldType("itemToeShapes")}
              />
              {filterFieldType === "itemToeShapes" &&
                showSuggestions &&
                searchResults.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="box-border flex flex-row justify-start px-1 pt-1 bg-white text-xs w-full z-[2]"
                      onKeyDown={(e) => handleSearchSelectItem(e, item)}
                      onClick={() => handleSelectItem(item)}
                      tabIndex={0}
                    >
                      <span className="w-full">{item.name}</span>
                    </div>
                  );
                })}
            </div>
            <div className="max-h-[25px] pl-0.5 flex w-1/3 text-xs absolute top-0 left-2/3">
              {selectedToeShapes.map((item, index) => {
                return (
                  <div key={item.id} className="flex border max-h-full mr-1">
                    <div className="max-h-full bg-cyan-50 max-w-full">
                      {item.name}
                    </div>
                    <button
                      className="pl-0.5"
                      type="button"
                      onClick={() => {
                        setSelectedToeShapes(
                          selectedToeShapes.filter((_, idx) => idx !== index)
                        );
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemDaysInStockRange">
              Days In Stock
            </label>
            <div className="flex w-2/4" id="itemDaysInStockRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemDaysInStockRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemDaysInStockRange.start}
                  onChange={(e) => {
                    setItemDaysInStockRange({
                      ...itemDaysInStockRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemDaysInStockRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemDaysInStockRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemDaysInStockRange.end}
                  onChange={(e) => {
                    setItemDaysInStockRange({
                      ...itemDaysInStockRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemDaysInStockRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemSoldQuantityRange">
              Sold Quantity
            </label>
            <div className="flex w-2/4" id="itemSoldQuantityRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemSoldQuantityRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemSoldQuantityRange.start}
                  onChange={(e) => {
                    setItemSoldQuantityRange({
                      ...itemSoldQuantityRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemSoldQuantityRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemSoldQuantityRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemSoldQuantityRange.end}
                  onChange={(e) => {
                    setItemSoldQuantityRange({
                      ...itemSoldQuantityRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemSoldQuantityRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemReturnedQuantityRange">
              Returned Quantity
            </label>
            <div className="flex w-2/4" id="itemReturnedQuantityRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemReturnedQuantityRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemReturnedQuantityRange.start}
                  onChange={(e) => {
                    setItemReturnedQuantityRange({
                      ...itemReturnedQuantityRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemReturnedQuantityRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemReturnedQuantityRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemReturnedQuantityRange.end}
                  onChange={(e) => {
                    setItemReturnedQuantityRange({
                      ...itemReturnedQuantityRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemReturnedQuantityRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemLowStockThresholdRange">
              Low Stock Thrshld.
            </label>
            <div className="flex w-2/4" id="itemLowStockThresholdRange">
              <div className="flex w-1/2">
                <label
                  className="w-1/3"
                  htmlFor="itemLowStockThresholdRangeMin"
                >
                  Min
                </label>
                <input
                  type="text"
                  value={itemLowStockThresholdRange.start}
                  onChange={(e) => {
                    setItemLowStockThresholdRange({
                      ...itemLowStockThresholdRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemLowStockThresholdRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label
                  className="w-1/3"
                  htmlFor="itemLowStockThresholdRangeMax"
                >
                  Max
                </label>
                <input
                  type="text"
                  value={itemLowStockThresholdRange.end}
                  onChange={(e) => {
                    setItemLowStockThresholdRange({
                      ...itemLowStockThresholdRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemLowStockThresholdRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemLeadTimeToRestockRange">
              Lead Time Restk.
            </label>
            <div className="flex w-2/4" id="itemLeadTimeToRestockRange">
              <div className="flex w-1/2">
                <label
                  className="w-1/3"
                  htmlFor="itemLeadTimeToRestockRangeMin"
                >
                  Min
                </label>
                <input
                  type="text"
                  value={itemLeadTimeToRestockRange.start}
                  onChange={(e) => {
                    setItemLeadTimeToRestockRange({
                      ...itemLeadTimeToRestockRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemLeadTimeToRestockRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label
                  className="w-1/3"
                  htmlFor="itemLeadTimeToRestockRangeMax"
                >
                  Max
                </label>
                <input
                  type="text"
                  value={itemLeadTimeToRestockRange.end}
                  onChange={(e) => {
                    setItemLeadTimeToRestockRange({
                      ...itemLeadTimeToRestockRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemLeadTimeToRestockRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemReorderLevelRange">
              Reorder Level
            </label>
            <div className="flex w-2/4" id="itemReorderLevelRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemReorderLevelRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemReorderLevelRange.start}
                  onChange={(e) => {
                    setItemReorderLevelRange({
                      ...itemReorderLevelRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemReorderLevelRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemReorderLevelRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemReorderLevelRange.end}
                  onChange={(e) => {
                    setItemReorderLevelRange({
                      ...itemReorderLevelRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemReorderLevelRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemReorderQuantityRange">
              Reorder Quantity
            </label>
            <div
              className="flex w-2/4"
              id="itemReorderQuantityRangeitemReorderQuantityRange"
            >
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemReorderQuantityRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemReorderQuantityRange.start}
                  onChange={(e) => {
                    setItemReorderQuantityRange({
                      ...itemReorderQuantityRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemReorderQuantityRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemReorderQuantityRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemReorderQuantityRange.end}
                  onChange={(e) => {
                    setItemReorderQuantityRange({
                      ...itemReorderQuantityRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemReorderQuantityRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div>
          {/* <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemStorageType">
              Storage Type
            </label>
            <input
              id="itemStorageType"
              value={itemStorageType}
              onChange={(e) => {
                setStorageType(e.currentTarget.value);
              }}
              className="border w-2/4"
              type="text"
            />
          </div> */}
          {/* <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemDemandForecastRange">
              Demand Forecast
            </label>
            <div className="flex w-2/4" id="itemDemandForecastRange">
              <div className="flex w-1/2">
                <label className="w-1/3" htmlFor="itemDemandForecastRangeMin">
                  Min
                </label>
                <input
                  type="text"
                  value={itemDemandForecastRange.start}
                  onChange={(e) => {
                    setItemDemandForecastRange({
                      ...itemDemandForecastRange,
                      start: e.currentTarget.value,
                    });
                  }}
                  id="itemDemandForecastRangeMin"
                  className="border w-2/3"
                />
              </div>
              <div className="flex w-1/2 ml-2">
                <label className="w-1/3" htmlFor="itemDemandForecastRangeMax">
                  Max
                </label>
                <input
                  type="text"
                  value={itemDemandForecastRange.end}
                  onChange={(e) => {
                    setItemDemandForecastRange({
                      ...itemDemandForecastRange,
                      end: e.currentTarget.value,
                    });
                  }}
                  id="itemDemandForecastRangeMax"
                  className="border w-2/3"
                />
              </div>
            </div>
          </div> */}
          <div className="flex w-full mx-auto">
            <label className="w-1/3" htmlFor="itemIsActive">
              Is Active
            </label>
            <select
              value={itemIsActive}
              onChange={(e) => setItemIsActive(e.currentTarget.value)}
              id="itemIsActive"
              className="border w-1/3"
            >
              <option default value="true">
                Yes
              </option>
              <option value="false">No</option>
            </select>
          </div>
        </div>
        <button
          onClick={(e) => applyFilterButtonHandler(e)}
          className="bg-cyan-100 rounded-xl p-1 border m-1"
        >
          Apply Filters
        </button>
      </div>
      <div className="bg-cyan-50 max-w-2/3 overflow-x-auto">
        <table>
          <thead>
            <tr className="flex">
              <th className="w-[30px] border p-1">Sr.</th>
              <th className="w-[100px] border">SKU</th>
              <th className="w-[100px] border">Product Name</th>
              <th className="w-[50px] border">Size</th>
              <th className="w-[100px] border">Color</th>
              <th className="w-[50px] border">Qty.</th>
              <th className="w-[70px] border">MRP</th>
              <th className="w-[70px] border">Price</th>
              <th className="w-[90px] border">Category</th>
              <th className="w-[90px] border">Style</th>
              <th className="w-[90px] border">Sole Material</th>
              <th className="w-[90px] border">Upper Material</th>
              <th className="w-[70px] border">Heel Height</th>
            </tr>
          </thead>
          <tbody className="flex flex-col max-h-[450px] overflow-y-auto text-sm">
            {filterResults.map((item, index) => {
              return (
                <tr key={item.id} className="">
                  <td className="w-[30px] border px-0.5">{index + 1}</td>
                  <td className="w-[100px] border px-0.5">{item.sku}</td>
                  <td className="w-[100px] border px-0.5">{item.productName}</td>
                  <td className="w-[50px] border px-0.5">{item.size}</td>
                  <td className="w-[100px] border px-0.5">{item.color}</td>
                  <td className="w-[50px] border px-0.5">{item.quantity}</td>
                  <td className="w-[70px] border px-0.5">{item.mrp}</td>
                  <td className="w-[70px] border px-0.5">{item.price}</td>
                  <td className="w-[90px] border px-0.5">{item.category}</td>
                  <td className="w-[90px] border px-0.5">{item.style}</td>
                  <td className="w-[90px] border px-0.5">{item.soleMaterial}</td>
                  <td className="w-[90px] border px-0.5">{item.upperMaterial}</td>
                  <td className="w-[70px] border px-0.5">{item.heelHeight}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FilterInventory;
