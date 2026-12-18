import { Product } from "../data/data"

type PropType={
    products: Product[],
    header: string[],
    onAddBtnChange: (product: Product) => void
}
export const ProductTable = (props:PropType) =>{
    const {header, products, onAddBtnChange} = props;
    return (<div>
        { products.length>0 ? <table>
            <thead>
                <tr>
                    {header.map(item=><td key={item}>{item}</td>)}
                </tr>
            </thead>
            <tbody>
                {products.map((item: Product) =><tr>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.price}</td>
                    <td>{item.stock}</td>
                    <td><button disabled={item.stock===0} onClick={()=>onAddBtnChange(item)} >Add</button></td>
                </tr>)}
            </tbody>
        </table> : <div>No records found</div>}
    </div>)
}