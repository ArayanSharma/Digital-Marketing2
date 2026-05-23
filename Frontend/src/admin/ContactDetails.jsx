import { useState, useEffect } from "react";
import axios from "axios";

const Contact = () => {
  const[contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/contact");
        setContacts(response.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div>
      <h2>Contact Details</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Phone</th>
            
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact._id}>
              <td>{contact.name}</td>
              <td>{contact.service}</td>
              <td>{contact.mobile}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Contact;