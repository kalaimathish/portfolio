import { useReducer } from "react";
const Reducer=(state,action)=>{
    switch(action.type){
        case "increment":
            return{ count: state.count+1};
        case "Decrement":
            return{count: state.count-1};
        case "Reset":
            return{count:0};
        default:
            return state;
    }
}
    function Countings(){
        const[state,dispatch]=useReducer(Reducer,{count:0})
        return(
            <div>
                <h1>{state.count}</h1>
                <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
                <button onClick={()=>dispatch({type:'Decrement'})}>Decrement</button>
                <button onClick={()=>dispatch({type:'Reset'})}>Reset</button>

            </div>
            );
        }
        export default Countings;
    
