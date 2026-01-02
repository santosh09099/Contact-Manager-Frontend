import React, { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [contacts, setContacts] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchContacts = async () => {
    try {
      const res = await axios.get(API_URL);
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = (newContact) => {
    setContacts([newContact, ...contacts]);
    setSuccessMessage("Contact added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const deleteContact = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setContacts(contacts.filter((c) => c._id !== id));
      setSuccessMessage("Contact deleted successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const sortContacts = (key) => {
    const sorted = [...contacts].sort((a, b) =>
      a[key].localeCompare(b[key])
    );
    setContacts(sorted);
  };

  return (
    <div className="container">
      <h1>Contact Management</h1>
      {successMessage && <p className="success">{successMessage}</p>}
      <ContactForm addContact={addContact} />
      <ContactList
        contacts={contacts}
        deleteContact={deleteContact}
        sortContacts={sortContacts}
      />
    </div>
  );
}

console.log("API URL =", process.env.REACT_APP_API_URL);


export default App;
