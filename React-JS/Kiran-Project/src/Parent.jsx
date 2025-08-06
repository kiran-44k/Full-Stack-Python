import Child from './Child';
import {userContext} from './App.jsx';
import {useContext} from 'react';
const Parent =()=>{
    const {name,fav}=useContext(userContext);
    
    return(
        <div>
            <Child name={{name,fav}}/>
            
        </div>
    )
}
export default Parent