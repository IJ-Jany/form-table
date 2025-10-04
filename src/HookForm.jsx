import React from 'react';
import UseInputField from './useInputField';

const HookForm = () => {
const [name,nameOnChange] = UseInputField('')
const [email,emailOnChange] = UseInputField('')

    const handleSubmit = e => {
        e.preventDefault()
        console.log('submit',name,email)
    }

    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input placeholder='name' defaultValue={name} type="text" name="" id="" onChange={nameOnChange}/>
                <br />
                <input placeholder='email' defaultValue={email} onChange={emailOnChange} type="email" name="" id="" />
                 <br />
            <input type="submit" name="" id="" />
            </form>
           
        </div>
    );
};

export default HookForm;