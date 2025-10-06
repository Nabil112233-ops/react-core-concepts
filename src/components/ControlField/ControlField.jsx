import React, { useState } from 'react'

function ControlField() {

    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [mobileNumber, setMobileNumber] = useState('')


    const handleSubmit = (e) => {
        e.preventDefault()
        if(password.length < 6) {
            setError('6 or more longer character for submited')
        }
        else{
            setError('')
        }
    }

    const handlePasswordOnChange = e => {
        console.log(e.target.value)
        setPassword(e.target.value)

        if (password.length < 5 ) {
            setError('Password must be 6 characters or longer')
        }
        else{
            setError('')
        }
    }

    const handleNumberOnChange = e => {
        console.log(e.target.value)
        setMobileNumber(e.target.value)

        if(mobileNumber.length < 10 ) {
            setError('mobile number must be 11 characters')
        }
        else{
            setError('')
        }
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder='Email' required />
        <br />
        <input type="number" name="number" onChange={handleNumberOnChange} defaultValue={mobileNumber} required/>
        <br />
        <input type="password" onChange={handlePasswordOnChange} defaultValue={password} name="password" required /> 
        <br />
        <input type="submit" value="submit" />
      </form>
      <p>
        {error}
      </p>
    </div>
  )
}

export default ControlField
