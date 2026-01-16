import {useState} from 'react';
import './App.css';
import {getData, type Data} from "./data/getData.ts";
import {Table} from "./components/Table.tsx";

function App() {
    const [mockData] = useState<Data[]>(() =>getData())

    return (
        <div className="dashboard-container">
            <Table data={mockData} />
        </div>
    );
}



export default App;
