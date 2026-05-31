import {useState} from 'react';

function Search({}) {
    const {search, setSearch} = useState('');
    return(
        <div>
            <input
            placeholder="Search accounts..."
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            />
        </div>
    );
}