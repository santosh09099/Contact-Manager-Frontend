import React from "react";

const ContactList = ({ contacts, deleteContact, sortContacts }) => {
  return (
    <div>
      <div className="sort-buttons">
        <button onClick={() => sortContacts("name")}>Sort by Name</button>
        <button onClick={() => sortContacts("email")}>Sort by Email</button>
        <button onClick={() => sortContacts("phone")}>Sort by Phone</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.message}</td>
              <td>
                <button onClick={() => deleteContact(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactList;
