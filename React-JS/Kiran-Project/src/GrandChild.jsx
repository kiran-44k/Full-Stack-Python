
import {userContext} from './App.jsx';
import {useContext} from 'react';

const GrandChild =() =>{
    const {name,fav} = useContext(userContext)

    return(
        <div>
            <h1>Finally got the parent Name:</h1>
            <h1>GrandChild</h1>
            <h2>GrandChild name is:{name}</h2>
            <h2>Fav is: {fav}</h2>
        </div>
    )

}
export default GrandChild