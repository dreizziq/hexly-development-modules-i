"use client";
import { useState } from "react";
export default function Counter(){const [count,setCount]=useState(0);return <button className="button" onClick={()=>setCount(count+1)}>Нажатий: {count}</button>}
