import accounts from '../../components/accountsform';
import AccountList from '../../components/accountlist';

function dashboard(){
    return(
        <div>
            <h1>Dashboard</h1>
            <accounts />
            <AccountList />
        </div>
    );
}

export default dashboard;
