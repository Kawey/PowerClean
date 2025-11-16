'use client'
import {useState} from "react"
export default function Counter() {
    const [counter, setCounter] = useState(0);
    function addCount()
    {
        setCounter(counter+1)
    }
    return (
        <button className="px-4 py-2 bg-blue-100 rounded hover:bg-blue-200 " onClick={addCount}>{counter}</button>
    )
}