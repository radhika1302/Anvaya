
import React, { useState, useEffect, useRef } from "react";
import SidebarP from "../pages/SidebarP"; 
import ProfilePanel from "./ProfilePanel";

const PeoplePage = () => {
  const [selectedSeniors, setSelectedSeniors] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(""); // Store selected company
  const profileRef = useRef(null);
  const pageRef = useRef(null); 

  const handleSelectCompany = (seniors, companyName) => {
    setSelectedSeniors(seniors);
    setSelectedCompany(companyName); 
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current && 
        !profileRef.current.contains(event.target) && 
        pageRef.current && 
        !pageRef.current.contains(event.target) 
      ) {
        setSelectedSeniors([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="people-page" ref={pageRef}>
      <SidebarP onSelectContact={handleSelectCompany} />

      {/* Display selected company name on top-left outside the sidebar */}
      {selectedCompany && (
        <div className="selected-company-name">
          🏢 {selectedCompany}
        </div>
      )}

      {selectedSeniors.length > 0 && (
        <div className="seniors-display" ref={profileRef}>
          {selectedSeniors.map((senior, index) => (
            <ProfilePanel key={index} selectedContact={senior} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PeoplePage;

