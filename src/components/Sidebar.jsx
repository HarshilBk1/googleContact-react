import React from "react";

function Sidebar() {
  return (
    <div className="sidebar">
      <button className="create-btn">+ Create Contact</button>

      <div className="nav-item">Contacts</div>
      <div className="nav-item">Frequently contacted</div>
      <div className="nav-item">Directory</div>
    </div>
  );
}

export default Sidebar;