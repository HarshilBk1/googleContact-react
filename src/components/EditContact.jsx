import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditContact({ contacts, setContacts }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const contact = contacts.find((c) => c.id === Number(id));

    const [name, setName] = useState(contact.name);
    const [email, setEmail] = useState(contact.email);
    const [phone, setPhone] = useState(contact.phone);

    const handleSave = () => {
        const updatedContacts = contacts.map((c) => {
            if (c.id === Number(id)) {
                return {
                    ...c,
                    name,
                    email,
                    phone
                };
            }
            return c;
        });

        setContacts(updatedContacts);

        navigate(`/contact/${id}`); // now correctly work thase
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Edit Contact</h2>

            <input value={name} onChange={(e) => setName(e.target.value)} />
            <br /><br />

            <input value={email} onChange={(e) => setEmail(e.target.value)} />
            <br /><br />

            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
            <br /><br />

            <button
                onClick={handleSave}
                style={{ padding: "10px 20px", borderRadius: "5px", cursor: "pointer", marginLeft: "10px" }}
            >
                back
            </button>

            <button
                onClick={handleSave}
                style={{
                    padding: "10px 20px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginLeft: "10px",
                    backgroundColor: "#1a73e8",
                    color: "white",
                    border: "none"
                }}
            >
                Save
            </button>
        </div>
    );
}

export default EditContact;