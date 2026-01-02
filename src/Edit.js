import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import firebaseDb from './Firebase';

const Edit = () => {
  let query = new URLSearchParams(useLocation().search);
  const [data, setData] = useState({
    firstname: '',
    lastname:'',
    email:''
  })
  useEffect(()=>setData({...data,
    firstname: query.get('firstname'),
    lastname:query.get('lastname'),
    email:query.get('email')
  }),[])
  const {firstname, lastname, email} = {...data};
  const changeHandler = (e) => {
    setData({...data, [e.target.name]: e.target.value})
  }
  const submitHandler = (e) => {
    let key = query.get('key');
    e.preventDefault();
    firebaseDb.child(`/register/${key}`).set(data, 
      err=>{
        if(err) {
          console.log(err)
        } else {
          alert("Data updated")
        }
      }
    )
  }
  return (
    <div className='container mt-2'>
      <h1>Edit Form</h1>
      <form className='mt-5' onSubmit={submitHandler}>
            <div className='form-group'>
              <div className='row'>
                <label className='form-label col-md-2'>First Name</label><br/>
                <input className='form-control col-md-4 mb-2' autoComplete='off' value={firstname} onChange={changeHandler} type='text' name='firstname' /><br/>
              </div>
              <div className='row'>
                <label className='form-label col-md-2'>Last Name</label><br/>
                <input className='form-control col-md-4 mb-2'  autoComplete='off' value={lastname} onChange={changeHandler} type='text' name='lastname' /><br/>
              </div>
              <div className='row'>
                <label className='form-label col-md-2'>Email</label><br/>
                <input className='form-control col-md-4 mb-2'  autoComplete='off' value={email} onChange={changeHandler} type='email' name='email' /><br/>
              </div>
              <input className='form-control w-50 btn btn-success' type='submit' value='Save' /><br/>
            </div>
      </form>
    </div>
  )
}

export default Edit
