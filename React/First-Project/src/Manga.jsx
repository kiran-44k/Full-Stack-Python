const Manga = (props) =>{
    return(
       <center><div>
            <h1 >FRUIT:{props.data.name}</h1>
            <img src={props.data.photo} alt="mango"/>
            <h3>{props.data.intro}</h3>
            <h3>{props.data.price}</h3>
            <h3>{props.data.soldout}</h3>
        </div>
        </center>
    )
}
export default Manga;