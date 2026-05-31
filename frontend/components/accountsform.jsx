import {useState} from 'react';
import api from '../src/Services/api';
function AccountsForm(){
    const [name, setName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [balance, setBalance] = useState('');

    const submit = async () => {
        try {
            await api.post('/accounts/', {
                name: name,
                account_number: accountNumber,
                balance: balance,
            });
            alert("Account created successfully!");
        } catch (error) {
            console.error("Error creating account:", error);
            alert("Failed to create account.");
        }   
    }

    return(
        <div>
            <h2>Create Account</h2> 
            <input
                type="text"
                placeholder="Name"
                value={name}    
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Account Number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
            />
            <input
                type="number"   
                placeholder="Balance"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
            />
            <button onClick={submit}>Create Account</button>
        </div>
    );
}

export default AccountsForm;