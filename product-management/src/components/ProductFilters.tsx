import React from "react";
import { CATEGORIES, Product, SORTINGBY } from "../data/data";
type FilterProps={
    products: Product[],
    onSearch: React.ChangeEventHandler<HTMLInputElement>,
    onCategoryChange: React.ChangeEventHandler<HTMLSelectElement>,
    onSortChange: React.ChangeEventHandler<HTMLSelectElement>
}
export const ProductFilters = (props: FilterProps) =>{
    const {products, onSearch, onCategoryChange, onSortChange} = props;
    return (<div>
        <label>Search:
            <input type="text" placeholder="Type to search" name="Search" onChange={(e)=>onSearch(e)}/>
        </label>
        <label>Category Filter:
            <select onChange={(e)=>onCategoryChange(e)}>
            {CATEGORIES.map(item=><option key={item} value={item}>{item}</option>)}
        </select>
        </label>
        <label>Sorting:
             <select onChange={(e)=> onSortChange(e)}>
            {SORTINGBY.map(item=><option key={item} value={item}>{item}</option>)}
        </select>
        </label>
    </div>);
}