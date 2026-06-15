const Conditional_Rendering = () => {
    //!conditional rendering
    //1. ternary operator(condition ? true : false )
    //2. short circuit operator(condition && true)
    //3. nullish  operator(null || undefined  ?? true) it only works for data that contains null or undefined value
    //4. optional chaining operator (?) if it gets null or undefined dont processed further
    //5. short circuit logical OR (variable=true || default value ) user have to give number type value or it will take default value




    let status= null;
    let data = [1];
    let value=""
    let res= value || 0
    console.log(res)
    return(
        <div>
            <h1>Conditional Rendering</h1>
            <p>This is an example of conditional rendering in React.</p>
            <div>{
                  status === true ? <h2>True👍</h2> : <h2>False😓</h2>
                }
          
                  {
                  status &&  <h1>happy</h1>
                  }
                  {
                  status ??  <h1>sad</h1>
                  }
                  {
                  status ?.toUpperCase() 
                  }
                  <h1>
                    {
                        data.map(()=>{
                            return (
                                <h1>data</h1>
                            )
                        })
                    }
                  </h1>
        </div>
        </div>
        
    )
}

export default Conditional_Rendering;