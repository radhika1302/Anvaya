
import React from "react";

const ProfilePanel = ({ selectedContact }) => {
  if (!selectedContact) return <p>No senior selected.</p>;

  return (
    <div className="profile-panel">
      <h2><strong>{selectedContact.name}</strong></h2>
      <p><strong>Internship:</strong> {selectedContact.internship}</p>
      <p><strong>Batch:</strong> {selectedContact.batch}</p>
      <p><strong>Placement:</strong> {selectedContact.placement}</p>
      <p><strong>Experience:</strong> {selectedContact.experience}</p>
    </div>
  );
};

export default ProfilePanel;