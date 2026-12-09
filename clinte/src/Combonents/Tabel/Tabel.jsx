import React from 'react'
import './Tabel.css'
import { IoIosClose } from "react-icons/io";

const Tabel = ({userlist,editFn,deletRc}) => {



  return (
    <div className="table-wrapper">
    <table className="responsive-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Location</th>
          <th>Mobile Number</th>
          <th>Act</th>
        </tr>
      </thead>
      <tbody>
        {
          userlist.length > 0 ? userlist.map((user,index)=>{
            return(
                   <tr onClick={()=> editFn(user._id)}>
                      <td data-label="Name">{user.username}</td>
                      <td data-label="Location">{user.location}</td>
                      <td data-label="Mobile">{user.mobilnumber}</td>
                      <td onClick={(e)=> deletRc(e,user._id)}><IoIosClose/></td>
                   
                   </tr>
            )
          }):<div>Data Not Found !</div>
        }
         

      

          {/* <tr>
          <td data-label="Name">Alice Johnson</td>
          <td data-label="Role">Senior Developer</td>
          <td data-label="Status"><span className="status-badge active">Active</span></td>
        </tr> */}
         
      </tbody>
    </table>
  </div>
  )
}

export default Tabel