import { useState } from 'react'

import './App.css'
import React from "react";
import TopBar from "./components/Topbar";
import Sidebar from './components/Sidebar'
import ContactList from './components/ContactList'
import { contacts as initialContacts } from './data'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ContactDetail from "./components/ContactDetail";
import ContactEdit from "./components/EditContact";

function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <BrowserRouter>
      <TopBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="app-layout">
        <Sidebar />

        <div className="main">
          <Routes>
            <Route path="/" element={<ContactList contacts={filteredContacts} />} />
            <Route path="/contact/:id" element={<ContactDetail contacts={contacts} setContacts={setContacts} />} />
            <Route path="/edit/:id" element={<ContactEdit contacts={contacts} setContacts={setContacts} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

