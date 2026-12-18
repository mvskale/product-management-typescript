import { Product } from "../data/data";

type SelProdType={
    selectedProducts: Product[],
    onRemoveBtnClick: (product:Product)=>void
}

export const SelectedProducts = (props: SelProdType)=> {
    const {selectedProducts, onRemoveBtnClick}=props;
    return (<div>
        <h2>Selected Product List</h2>
        {selectedProducts?.length?<div><ul>
            {selectedProducts.map((item:Product)=>
                <li  key={item.id}>{item.name} {item.price} 
                <button onClick={()=>onRemoveBtnClick(item)}>Remove</button></li>
            )}
        </ul>
         <div>Total Amount: {selectedProducts.reduce((acc,a)=>acc+a.price,0)}</div>
        </div>:<div>No product selected</div>}
    </div>);
}