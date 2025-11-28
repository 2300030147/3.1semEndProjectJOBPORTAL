import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';

function RegistrationPage() {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegistration = async (e) => {
    e?.preventDefault?.();
    if (loading) return;
    if (!firstname || !lastname || !email || !password || !dob) {
      setErrorMsg('All fields are required.');
      return;
    }

    setLoading(true);
    try {
      const userData = {
        firstName: firstname,
        lastName: lastname,
        email: email,      // <-- important: 'email' (not emailId) if backend expects it
        birthDate: dob,
        password: password
      };

      const response = await axios.post(
        'http://localhost:9091/api/v1/customer/add',
        userData,
        { headers: { 'Content-Type': 'application/json' } }
      );

      console.log('User registered:', response.data);
      setRegistrationSuccess(true);
      setErrorMsg('');
    } catch (err) {
      console.error('Registration error:', err);
      setErrorMsg(
        err.response?.data ||
        err.message ||
        'Registration failed. Check server logs.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (registrationSuccess) {
    return (
      <div className="centered-container">
        <div className="login-container">
          <h1>Registration Successful!</h1>
          <div className="registration-link">
            <p>To access your new account, <a href="/">Login here</a></p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="centered-container">
      <form className="login-container" onSubmit={handleRegistration}>
        <h2>Registration</h2>
        {errorMsg && <p className="error-text">{errorMsg}</p>}

        <div className="input-container">
          <input type="text" placeholder="Firstname" value={firstname} onChange={(e)=>setFirstName(e.target.value)} />
        </div>
        <div className="input-container">
          <input type="text" placeholder="Lastname" value={lastname} onChange={(e)=>setLastName(e.target.value)} />
        </div>
        <div className="input-container">
          <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="input-container">
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div className="input-container">
          <input type="date" placeholder="Birthdate" value={dob} onChange={(e)=>setBirthDate(e.target.value)} />
        </div>

        <button className="login-button" type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        <div className="login-link">
          <p className='registration-link'>Already have an account? <a href="/">Login here</a></p>
        </div>
      </form>
    </div>
  );
}

export default RegistrationPage;
