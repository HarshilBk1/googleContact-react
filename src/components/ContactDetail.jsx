import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function ContactDetail({ contacts, setContacts }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const contact = contacts.find((c) => c.id == id);

    if (!contact) return <h2>Contact Not Found</h2>;

    const handleDelete = () => {
        setContacts(contacts.filter(c => c.id !== contact.id));
        navigate("/");
    };

    return (
        <div style={{ padding: "20px" }}>


            <button onClick={() => navigate("/")}
                style={{ padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}>  Back  </button>
            <br /><br />



            <h2>{contact.name}</h2>
            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>


            <button
                onClick={handleDelete}
                style={{ padding: "10px 20px", backgroundColor: "red", color: "white", borderRadius: "5px", cursor: "pointer", marginLeft: "10px" }}
            >
                Delete
            </button>


            <button
                onClick={() => navigate(`/edit/${contact.id}`)}
                style={{ padding: "10px 20px", borderRadius: "5px", cursor: "pointer", marginLeft: "10px" }}
            >
                Edit
            </button>
        </div>
    );
}

export default ContactDetail;