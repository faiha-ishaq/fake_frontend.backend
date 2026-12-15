function Products(){


    const ListIteration = () => {
        return(products.map((val)=> {
            return <OneProduct key={val.id} name={val.name} price={val.price} />
        
    }))}

    return(
        <>
        <h1>Products</h1>
        <div className="grid grid-cols-3">
            {ListIteration()}
        </div>
        </>
    )
}