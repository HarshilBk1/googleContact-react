import React from "react";
import { Link } from "react-router-dom";

function ContactList({ contacts }) {
    return (
        <div>
            <h2>Contacts</h2>

            {contacts.map((c) => (
                <Link to={`/contact/${c.id}`} key={c.id} className="contact-row">

                    <div className="avatar">
                        {c.name[0]}
                    </div>

                    <div>
                        <div>{c.name}</div>
                        <div>{c.email}</div>
                    </div>

                </Link>
            ))}

        </div>
    );
}

export default ContactList;