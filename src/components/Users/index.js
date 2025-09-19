import "./index.css"
import UserDetail from "../UserDetail"
import {ThreeDots} from "react-loader-spinner"
import {Component} from "react"

class Users extends Component{
    state={initialList:[], isLoading:true}

    componentDidMount(){
        this.renderApi()
    }
    renderApi=async ()=>{
        const response=await fetch("https://jsonplaceholder.typicode.com/users")
        const data= await response.json()
        console.log(data)
        this.setState({initialList:data, isLoading:false})
    }
    render() {
        const {initialList,isLoading}=this.state
        return(
            <div className="main_conatiner">
                {
                    isLoading? (
                    <div className="loader">
                        <ThreeDots className="dots" height={70} width={70} color="black"/>    
                    </div>):(<ul className="unorder_cont">{initialList.map(each=><UserDetail details={each} key={each.id}/>)}</ul>)
                }
            </div>
        )
    }
}
export default Users