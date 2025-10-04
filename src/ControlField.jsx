import React, { useState } from 'react';

const ControlField = () => {
    const [password, setPassword] = useState('secret')
    const [error, setError] = useState('')

    const handleSubmit =(e)=>{
                e.preventDefault()
                // console.log('submitted')
                if(password.length < 6){
                    setError("password must be 6 character or more")
                }else{
                    setError('')
                } }

    const handleChange =(e)=> {
                console.log(e.target.value)
                setPassword(e.target.value)
                // if(password.length < 6){
                //     setError("password must be 6 character or more")
                // }else{
                //     setError('')
                // }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" id="" placeholder='Your email' required/>
                <br />
                <input type="password" name="password" onChange={handleChange} defaultValue={password} placeholder='password' required/>
                <br />
                <input type="submit" value="submit"/>
            </form>
            <p style={{color: 'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlField;