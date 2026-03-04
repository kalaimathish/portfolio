import { useEffect, useState } from "react";

function WindowInnerWidth(){
    const [width,setWidth]=useState(window.innerWidth);
    useEffect(()=>{
        const handleSize=()=> setWidth(window.innerWidth);
        window.addEventListener("resize",handleSize);

        return ()=> window.removeEventListener('resize',handleSize);
        
    },[])
    return width;
}
function WindowInnerSize(){
    const width = WindowInnerWidth();
    return(
        <>
        <p>screen size:{width}px</p>
        </>

    );
}
export default WindowInnerSize;