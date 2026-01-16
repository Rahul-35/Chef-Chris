import ReactMarkDown from "react-markdown"
import React, { useEffect } from "react"
import {ClockLoader} from "react-spinners"
import "../css/genchef.css"

export default function GenChef(props){

  const [loading,setLoading]=React.useState(false)

    React.useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000); // 3 seconds delay
  }, [])

  const loaderRef=React.useRef(null);

  useEffect(()=>{
    if(loading && loaderRef.current){
      loaderRef.current?.scrollIntoView({behavior:"smooth"});
    }
  },[loading])

  
  return(
        <>
        { loading  ? (<div ref={loaderRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <ClockLoader color="#115144ff" size={50} />
        </div>): <section>
             <h1>👨🏼‍🍳 Chef Chris Recommends:</h1>
            <ReactMarkDown>{props.recipe.recipe}</ReactMarkDown>
            <button className="refresh" onClick={() => window.location.reload()}>New Recipe in mind? Click Me 👨🏼‍🍳</button>
            </section>           
}
      </>
    )
}