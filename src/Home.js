import React, { useEffect, useState } from "react";
import firebaseDb from './Firebase';
import { useNavigate } from 'react-router-dom';


const App = () =>{
    let navigate = useNavigate();
    const [data, setData] = useState({
        firstname:'',
        lastname:'',
        email:''
    })
    const [getData, setGetData] = useState({});
    useEffect(()=>{
        firebaseDb.child('register').on('value', details => {
            setGetData(details.val());
        })
    },[])
    const {firstname, lastname, email} = {...data};
    const changeHandler = (e) => {
        setData({...data, [e.target.name]: e.target.value});
    }
    const submitHandler = async(e) => {
        e.preventDefault();
        var dataAdded = await firebaseDb.child('register').push(
            data,
            err=> {
                if(err) {
                    console.log(err)
                } else {
                    alert("Data added")
                }
            }
        )
        if (dataAdded) {
            setData({
                firstname:'',
                lastname:'',
                email:''
            })
        }
        // fetch('https://reactbasics-a9b9c-default-rtdb.firebaseio.com/userdata.json', {
        //     headers:{
        //         method: 'POST',
        //         body:JSON.stringify(data),
        //         'contentType' : 'application/json'
        //     }},data
        // )
    }
    const deleteHandler = key => {
        console.log("delete")
        firebaseDb.child(`register/${key}`).remove(err=>{
            if (err) {
                console.log(err)
            }
        })
    }
    return (
        <div>
            <center>
                <h1>Registration Form</h1>
                <form className='form-horizontal' autoComplete='off' onSubmit={submitHandler}>
                    <div className="form-group">
                        <label className='control-label col-sm-2'>First Name</label>
                        <div className='col-sm-4'>
                            <input className="form-control" type='text' name='firstname' onChange={changeHandler} value={firstname} placeholder='Enter first name'/>
                        </div>
                    </div>
                    <div className="form-group">
                        <label className='control-label col-sm-2'>Last Name</label>
                        <div className='col-sm-4'>
                            <input className="form-control" type='text' name='lastname' onChange={changeHandler}  value={lastname} placeholder='Enter last name'/>
                        </div>
                    </div>
                    <div className="form-group">
                        <label className='control-label col-sm-2'>Email</label>
                        <div className='col-sm-4'>
                            <input className="form-control" type='email' name='email' onChange={changeHandler}  value={email} placeholder='Enter email'/>
                        </div>
                    </div>
                    <div className='form-group'>
                        <div className='col-sm-offset-2 col-sm-10'>
                            <input type='submit' className="btn btn-success" value='Submit' /><br/>
                        </div>

                    </div>
                </form>
            </center>

            <div>
                {getData && 
                    Object.keys(getData).map(key=>
                        <div className="border ml-5">
                            <p className="ml-5 mt-2">FirstName :  {getData[key].firstname}</p>
                            <p className="ml-5">LastName :  {getData[key].lastname}</p>
                            <p className="ml-5">Email :  {getData[key].email}</p>
                            <button className="btn btn-success ml-5 mb-2" onClick={()=>navigate(`/edit?firstname=${getData[key].firstname}&lastname=${getData[key].lastname}&email=${getData[key].email}&key=${key}`)}>Update</button> &nbsp;
                            <button className="btn btn-danger ml-5 mb-2" onClick={()=> deleteHandler(key)}>Delete</button>
                        </div>
                    )                    
                }
            </div>
        </div>
    )
}
export default App;