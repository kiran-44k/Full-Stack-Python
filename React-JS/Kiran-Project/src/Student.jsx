const Student = ({StudentData})=>{
    // if( 
    //     StudentData.yearOfJoining === 2023 &&
    //     StudentData.yearOfPassout === 2027
    // ){
    //     return <h1>{StudentData.name} was passed with in a time period</h1>
    // }
    // else{
    //     return <h1>{StudentData.name} was not passed with in a time period</h1>
    // }
        return(
            <div>
                {
                StudentData.yearOfJoining === 2023 && StudentData.yearOfPassout === 2027?
                (<h1>{StudentData.name} was passed with in a time period</h1>):(<h1>{StudentData.name} was not passed with in a time period</h1>)}
            </div>
        );
 };


export default Student;
