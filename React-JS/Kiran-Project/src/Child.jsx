import GrandChild from "./GrandChild";
import {userContext} from './App.jsx';
import {useContext} from 'react';
const Child =()=>{
    const {name,fav}=useContext(userContext);
    
    return(
        <div>
            <GrandChild name={{name,fav}}/>
        </div>
    )

}
export default Child