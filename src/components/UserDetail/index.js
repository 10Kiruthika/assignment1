import "./index.css"
import {Component} from "react" 

class UserDetail extends Component{
    
    render(){
        const {details}=this.props
        const {name,email,phone,company,website,address}=details
        const {street,suite,zipcode}=address
        const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${name}.svg?options[mood][]=happy`;
        return (
            <li className="list_container">
                <img src={avatarUrl} alt={name} className="img_style"/>
                <div className="detail_cont">
                    <h1 className="heading">{name}</h1>
                    <p><span className="span_style">Email:</span> {email}</p>
                    <p><span className="span_style">Phone:</span> {phone}</p>
                    <p><span className="span_style">Company:</span> {company["name"]}</p>
                    <p><span className="span_style">Website:</span> {website}</p>
                    <p><span className="span_style">Address:</span> {street}, {suite}, {zipcode}</p>
                </div>
            </li>
        )
    }
}
export default UserDetail