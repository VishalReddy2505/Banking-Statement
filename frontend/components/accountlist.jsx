import {useEffect, useState} from 'react';
import api from '../src/Services/api';
function AccountList(){
    const [accounts, setAccounts] = useState([]);
    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const res = await api.get('/accounts/');
                setAccounts(res.data);
            } catch (error) {
                console.error("Error fetching accounts:", error);
            }
        }
        fetchAccounts();
    }, []);

    return(
        <div>
            <h2>Accounts</h2>
            <ul>    
                {accounts.map(account => (
                    <li key={account.id}>
                        {account.name} - {account.account_number} - ${account.balance}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AccountList;