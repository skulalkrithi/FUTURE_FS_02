import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LeadTable from './components/LeadTable';
import ContactForm from './components/ContactForm';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<ContactForm />} />
                <Route path="/admin" element={<LeadTable />} />
            </Routes>
        </Router>
    );
}

export default App;
