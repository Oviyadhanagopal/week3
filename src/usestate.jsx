import { useState } from 'react';

export default function Signup() {
  const [year, setYear] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checkbox, setCheckbox] = useState(false);

  function handle() {
    console.log("Year:", year);
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Remember Me:", checkbox);
  }

  return (
    <>
      <select value={year} onChange={e => setYear(e.target.value)}>
        <option value="">Select Course</option>
         <option value="MBA">MBA</option>
         <option value="MCA">MCA</option>
         <option value="MSC CS">MSC CS</option>
         <option value="MSW">MSW</option>
       </select>

       <div>Name:</div>
       <input
         type="text"
         value={name}
         onChange={e => setName(e.target.value)}
       />

       <div>Email:</div>
       <input
         type="email"
         value={email}
         onChange={e => setEmail(e.target.value)}
       />

       <div>Password:</div>
       <input
         type="password"
         value={password}
         onChange={e => setPassword(e.target.value)}
       />

       <div>
         <input
           type="checkbox"
           checked={checkbox}
           onChange={e => setCheckbox(e.target.checked)}
         />
         Remember Me
       </div>

       <button onClick={handle}>Submit</button>
     </>
   );
 }