import User from './User'

const Props_With_Conditional=()=>{
    let data=[
        {
            user:"sundari",
            age:23,
            email:"sundari@gmail.com",
            bike:"https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/royalenfield-classic-650-hotrod1743057249245.jpg?q=80"
        },

        {
            user:"mala",
            age:24,
            email:"mala@gmail.com",
            bike:null
        },


        {
            user:"shakila",
            age:25,
            email:"shakila@gmail.com",
            bike:"https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/royalenfield-classic-650-hotrod1743057249245.jpg?q=80"
        }

    ]
    return(
        <div>props_With_Conditional
            {
            data.map((ele)=>{
                return  <User data={ele}/>
            })
            }

        </div>

    )
}
export default Props_With_Conditional