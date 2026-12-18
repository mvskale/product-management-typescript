import React, { useState } from 'react';
import { ProductTable } from './ProductTable';
import { ProductFilters } from './ProductFilters';
import { SelectedProducts } from './SelectedProducts';
import { CATEGORIES, Header, Product, products } from '../data/data';
import { Summary } from './Summary';

export const ProductDashboard:React.FunctionComponent = () =>{
    const [visibleProducts, setVisibleProducts] = useState<Product[]>(products);
    const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

    const selectedTotal= selectedProducts.reduce((acc,a)=>acc+a.price,0)

    const onSearch: React.ChangeEventHandler<HTMLInputElement>= (e) =>{
        const seacrhParams: string = e.target.value.toLowerCase().trim();
        let filteredProducts= products;
        if(CATEGORIES.includes(e.target.value)){
            console.log(seacrhParams,"inside");
            filteredProducts= products.filter(item=> item.category.toLowerCase().includes(seacrhParams));
            setVisibleProducts(filteredProducts);
            return;
        }
        filteredProducts= products.filter(item=> item.name.toLowerCase().includes(seacrhParams));
        console.log(seacrhParams);
        setVisibleProducts(filteredProducts);
    }

    const onCategoryChange:React.ChangeEventHandler<HTMLSelectElement>= (e)=>{
        const category=e.target.value;
        console.log(category);
        if(category==="All"){
            setVisibleProducts(products);
            return;
        }
        const filteredProducts= products.filter(item=>item.category===category);
        setVisibleProducts(filteredProducts);
    }

    const onSortChange:React.ChangeEventHandler<HTMLSelectElement> = (e)=>{
        const sortType = e.target.value;
        console.log(sortType,"sortType");
        let sortedList=[...products];
        switch(sortType){
            case"Price Low → High":{
                sortedList.sort((a,b)=>a.price-b.price);
                break;
            }
            case"Price High → Low":{
                sortedList.sort((a,b)=>b.price-a.price);
                break;
            }
            case"Stock Low → High":{
                sortedList.sort((a,b)=>a.stock-b.stock);
                break;
            }
            case"Stock High → Low":{
                sortedList.sort((a,b)=>b.stock-a.stock);
                break;
            }
        }
        setVisibleProducts(sortedList);
    }
    const onAddBtnChange = (product:Product)=>{
        if(!selectedProducts?.find(item=>item.id===product.id)){
            const updateProduct= products.filter(item=>item.id===product.id);
            setSelectedProducts([...selectedProducts, ...updateProduct]);
        }
    }

    const onRemoveBtnClick = (product:Product)=>{
        const updateProducts= selectedProducts.filter(item=>item.id!==product.id);
        setSelectedProducts([...updateProducts]);
    }

    return(<div>
        <h1>Product Dashboard</h1>
        <ProductFilters products={visibleProducts} 
        onSearch={onSearch}
        onCategoryChange={onCategoryChange}
        onSortChange={onSortChange}
        />
        <ProductTable products={visibleProducts} header={Header} onAddBtnChange={onAddBtnChange}/>
        <SelectedProducts selectedProducts={selectedProducts} onRemoveBtnClick={onRemoveBtnClick}/>
        <Summary 
        totalProducts={products.length}
         filteredProducts={visibleProducts.length}
          selectedProducts={selectedProducts.length}
           selectedTotal={selectedTotal}
        />
        </div>);
}