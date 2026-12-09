import { useEffect, useRef, useState } from 'react'
import './App.css'
import { FaPlus } from "react-icons/fa6";
import Select from 'react-select'
import { IoIosClose } from "react-icons/io";
import toast,{Toaster} from 'react-hot-toast'
import axios from 'axios'
import dotenv from 'dotenv'
import Tabel from './Combonents/Tabel/Tabel';




function App() {
 const [formData,setFormData] = useState({username:"",location:"",mobilnumber:""})
 const [errorMessage,setErrorMessage] = useState("") 
 const [userslist,setuserslist] = useState([])
 const [filterdData,setFilterdData] = useState([])
 const [qurey,setQury] = useState("")
 const [deletId,setDeletId] = useState("")
 const [updateId,setUpdateId] = useState("")
 const [formMode,setFormMode] = useState("normal")

 const dialogRef = useRef(null)
 const deletDiloge =useRef(null)
 
 
 const openDialogRef = (id)=>{
  if(id){
    setUpdateId(id)
    setFormMode("Edite")
    const updateRec = filterdData.find(list=> list._id === id)
    setFormData({username:updateRec.username,location:updateRec.location,mobilnumber:updateRec.mobilnumber})
  }
  if(dialogRef.current){
    dialogRef.current.showModal()
  }
 }

 const closeDialogRef = ()=>{
  if(dialogRef.current){
    dialogRef.current.close()
  }
 }
 
const openDialogRefDelet = (e,id)=>{
  e.stopPropagation()
  setDeletId(id)
  if(deletDiloge.current){
    deletDiloge.current.showModal()
  }
 }

const closeDialogRefDelet = ()=>{
  if(deletDiloge.current){
    deletDiloge.current.close()
  }
 }



 //handle input
 const handleInput = (e)=>{
    const {name,value} = e.target
    setFormData(pre=> ({...pre,[name]:value}))
 }

 // fech records
 const fechData = async ()=>{
      const data = await axios.get(`${import.meta.env.VITE_API_URL}/users/AllUsers`)
      setuserslist(data.data)
      console.log(data)
    } 
 useEffect(()=>{
    fechData()
 },[])
 
 // folterd list
 useEffect(()=>{
     const filterdList =userslist.filter(data=>{
     const qureyStr = qurey.toLowerCase()
     if(!qureyStr) return data
     return data.username.toLowerCase().includes(qureyStr) || data.location.toLowerCase().includes(qureyStr)
    })
    console.log(filterdList)
   setFilterdData(filterdList)
 },[qurey, userslist])


 // save record 
 const saveRecord = async(e)=>{
      e.preventDefault()
      
      if(!formData.username)return setErrorMessage("Please Enter UserName")
      if(!formData.location)return setErrorMessage("Please Enter Location")
      if(!formData.mobilnumber)return setErrorMessage("Please Enter Mobile Number")
        
     try {
      const respons = await axios.post(`${import.meta.env.VITE_API_URL}/users/creatUser`,formData)
      console.log(respons)
      if(respons.status === 200 || respons.status === 201){
        toast.success(respons.data.message)
        closeDialogRef()
        setFormData({username:"",location:"",mobilnumber:""})
        fechData()
      }
     } catch (error) {
          if(error.response && error.response.data){
             toast.error(error.response.data.message)
           }else{
            toast.error("Somthing Went Wrong")
           }
     }
      
 }

 // error message clearing efect
useEffect(()=>{
      if(formData.username) setErrorMessage("")
      if(formData.location) setErrorMessage("")
      if(formData.mobilnumber) setErrorMessage("")
},[formData])


 // update record fn
 const update = async(e)=>{
      e.preventDefault() 

      if(!formData.username)return setErrorMessage("Please Enter UserName")
      if(!formData.location)return setErrorMessage("Please Enter Location")
      if(!formData.mobilnumber)return setErrorMessage("Please Enter Mobile Number")
      
      try {
        const respons = await axios.put(`${import.meta.env.VITE_API_URL}/users/UpdateUser`,formData,{params:{id:updateId}})
        if(respons.status === 200 || respons.status === 201){
          toast.success(respons.data.message)
          closeDialogRef()
          setFormData({username:"",location:"",mobilnumber:""})
          setFormMode("normal")
          fechData()
        }
      } catch (error) {
           if(error.response && error.response.data){
             toast.error(error.response.data.message)
           }else{
            toast.error("Somthing Went Wrong")
           }
      }

 }

// delet record
 const deleteRecord = async()=>{
  
    try {
      const response = await axios.delete(`${import.meta.env.VITE_API_URL}/users/deletUser`,{params:{id:deletId}})
      if(response.status === 200 || response.status === 201){
        toast.success(response.data.message)
        closeDialogRefDelet()
        fechData()
      }
    } catch (error) {
          if(error.response && error.response.data){
             toast.error(error.response.data.message)
            }else{
            toast.error("Somthing Went Wrong")
            }
    }
    
 }


 // delet record fn
 const handelDeletpBox = ()=>{
    setDeletPermition("ok")
    closeDialogRefDelet()
 }

 // handel serchbox clear 
 const handelClear = (e)=>{
         e.preventDefault()
         e.stopPropagation()
         setQury("")
 }

  return (
    <>
     <Toaster position='top-center' reverseOrder={false}/>

     <nav>
      <h1 className='fjalla-one-regular'>User<span className='letter-color'>Book</span></h1>
      
     
      <Select className='web-search-input'
      placeholder={"Search Here..."}
      inputValue={qurey}
      onInputChange={(text,{action})=>{
        if(action === "input-change") setQury(text)
      }}
      menuIsOpen={false}
      components={{
        DropdownIndicator:()=> null,
        IndicatorSeparator: () => null,
        IndicatorsContainer:()=> qurey ? <div 
                                          onMouseDown={handelClear}
                                          onTouchEnd={handelClear}
                                            style={{
                                              padding: '0 10px',
                                              cursor: 'pointer',
                                              color: '#b72a2a',
                                              display: 'flex',
                                              alignItems: 'center',
                                              fontSize: '25px'
                                            }}
                                          > 
                                          <IoIosClose/>
                                         </div>: null

      }}
     
      />

       <div className='create-user-btn cta-btn' onClick={()=>openDialogRef()}>
           <span ><FaPlus/></span>
           <p>Create User</p>
       </div>
      
     </nav>
     <Select
       className='mobile-search-input'
       placeholder={"Search Here..."}
       inputValue={qurey}
       onInputChange={(text,{action})=>{
       if(action === "input-change") setQury(text)
       }}
       menuIsOpen={false}
       components={{
        DropdownIndicator:()=> null,
        IndicatorSeparator: () => null,
        IndicatorsContainer:()=> qurey ? <div 
                                          onMouseDown={handelClear}
                                          onTouchEnd={handelClear}
                                          style={{
                                              padding: '0 10px',
                                              cursor: 'pointer',
                                              color: '#b72a2a',
                                              display: 'flex',
                                              alignItems: 'center',
                                              fontSize: '25px'
                                          }}
                                          > 
                                          <IoIosClose/>
                                         </div>: null

      }}
     />

     {/* <div className='table-wrapper'>
       <table>
             <thead>
                    <tr>
                      <th>User Name</th>
                      <th>Location</th>
                      <th>Mobile Number</th>
                    </tr>
              </thead>
       </table>
        <div className='table-scroll'>
            <table className='content-table'>
                {filterdData.length >0 ? <tbody>
                  {
                    filterdData.map((user,index)=>{
                      const avtharText = user.username.slice(0,2).toUpperCase()
                      return(
                      <tr onClick={()=> update()}>
                          <td>
                            <div className='user-info'>
                                  <div className='avatar'>{avtharText}</div>
                                  <span className='user-name'>{user.username}</span>
                                  
                            </div>
                          </td>
                          <td>{user.location}</td>
                          <td>
                              <div className='action-cell'>
                                <p>{user.mobilnumber}</p>
                                <p onClick={(e)=>deleteRecord(e)}><IoIosClose/></p>
                              </div>
                          </td>    
                     </tr>
                      )
                    })
                  }
                </tbody>:<h2>Data Not Found</h2>}
           
            </table>
        </div>
      
    </div> */}
    {/* recordstabel */}
    <Tabel
    userlist={filterdData}
    editFn={openDialogRef}
    openDeltBox={openDialogRefDelet}
    deletRc={openDialogRefDelet}
    
    />
  
     {/* form */}
     <dialog ref={dialogRef} className='reg-dialog '>
            <div className='dialog-header'>
                <h4>User Registration Form </h4>
            </div>
            <div className='dialog-content'>
               
               <form action="" onSubmit={(e)=>saveRecord()}>
                    <div className='form-field' >
                        <label htmlFor="username">User Name</label>
                        <input type="text" value={formData.username} placeholder='Enter User Name' name='username' onChange={(e)=>handleInput(e)} />
                    </div>
                    <div className='form-field'>
                        <label htmlFor="location">Location</label>
                        <input type="text" value={formData.location}  placeholder='Enter Location' name='location' onChange={(e)=>handleInput(e)} />
                    </div>
                    <div className='form-field'>
                          <label htmlFor="mobileNumber">Mobile Number</label>
                          <input type="text" value={formData.mobilnumber} placeholder='Enter Mobile Number' name='mobilnumber' onChange={(e)=>handleInput(e)} />
                    </div>
                    {errorMessage && <p className='warning-message'>{errorMessage}</p>}
                  
               </form>
            </div>
            <div className='dialog-footer'>
                <button className='btn' onClick={()=>closeDialogRef()}>Close</button>
                <button className='btn' onClick={(e)=> formMode === "normal" ?saveRecord(e):update(e)}>Save</button>  
            </div>
     </dialog>
     <dialog ref={deletDiloge} className="delete-dialog" id="deleteDialog">
              
               <div className="card">
                  <div className="icon">🗑️</div>
                  <h2>Delete this item?</h2>
                  <p>This action cannot be undone.</p>
                  <div className="actions">
                      <button className="cancel" onClick={()=>closeDialogRefDelet()}>Cancel</button>
                      <button className="delete" onClick={()=> deleteRecord()}>Delete</button>
                  </div>
              </div>
     </dialog>
    </>
  )
}

export default App
