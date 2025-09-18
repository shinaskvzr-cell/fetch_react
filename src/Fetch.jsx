import React, { useEffect, useState } from 'react'

function Fetch() {
    const [quote, setQuote] = useState([])

    useEffect(() => {
        fetch("https://dummyjson.com/quotes")
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data.quotes)
            setQuote(data.quotes)
        })
        .catch((error)=>{
            console.log("ERRRooorrrrrrrrrrrrrrr")
        })
    },[])

    return (
        <div>
            <h1>Fetched Quotes</h1>
            {quote.slice(0,25).map((a)=>(
                <h1 key={a.id}>{a.id}){a.quote}</h1>
            ))}
        </div>
    )
}

export default Fetch