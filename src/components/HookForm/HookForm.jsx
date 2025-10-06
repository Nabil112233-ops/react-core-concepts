import React from 'react'
import useInputField from '../../Hooks/useInputField';

function HookForm() {

    const [name, nameOnChange] = useInputField('')
    const [email, emailOnChange] = useInputField('')
    const [password, passwordOnChange] = useInputField('')

    const handleSubmit = e => {
        e.preventDefault();
        console.log('submit', name, email, password);
    }


  return (
    <div>
        <form onSubmit={handleSubmit}>
          <input type="text" onChange={nameOnChange} defaultValue={name}/>
          <br />
          <input type="email" onChange={emailOnChange} name="" id="" />
          <br />
          <input type="password" name="" onChange={passwordOnChange} id="" />
          <input  type="submit" value="submit" />
        </form>
    </div>
  )
}

export default HookForm;
