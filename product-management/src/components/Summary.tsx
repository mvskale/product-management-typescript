type SummaryProps={
    totalProducts: number,
    filteredProducts: number,
    selectedProducts: number,
    selectedTotal: number
}
export const Summary=({totalProducts, filteredProducts, selectedProducts, selectedTotal}:SummaryProps) =>{
    const stats = [
        {label:"Total Products", value:totalProducts},
        {label:"Filtered Products", value:filteredProducts},
        {label:"Selected Products", value:selectedProducts},
        {label:"Selected Total", value:selectedTotal},
    ];
    return(
        <div>
            <h2>**Summary**</h2>
            <dl>
                {stats.map(item=> <div>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                </div>)
                }
            </dl>
        </div>
    )
}