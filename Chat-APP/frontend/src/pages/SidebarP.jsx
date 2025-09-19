

import React, { useState } from 'react';
import './SidebarP.css';

const SidebarP = ({ onSelectContact }) => {
  const [searchValue, setSearchValue] = useState('');
  const [showCompanies, setShowCompanies] = useState(false);
  const [expandedCompany, setExpandedCompany] = useState(null);
  const [searchResults, setSearchResults] = useState([]); // Stores filtered companies
  const [selectedCompany, setSelectedCompany] = useState(null); // Track selected company

  const companies = [
    {
      name: "Amazon",
      seniors: [
        { name: "Aayushi", internship: "Amazon", batch: "2021-2025", placement: "BNY", experience: "Google WE , Smart India Hackathon Finalist", projects: "-", image: '/userlogo.png' },
        { name: "Charu", internship: "Amazon", batch: "2021-2025", placement: "BNY", experience: "JPMC CFG , Google Summer of Code (GSoC)", image: '/userlogo.png' },
        { name: "Jiya", internship: "Amazon", batch: "2021-2025", placement: "Visa", experience: "Google WE , Campus Ambassador for Tech Companies", projects: "-", image: '/userlogo.png' },
        { name: "Pranjal", internship: "Amazon", batch: "2021-2025", placement: "Goldman Sachs", experience: "Futureforce", image: '/userlogo.png' },
        { name: "Jayshree", internship: "Amazon", batch: "2022-2026", placement: "Google", experience: "Google WE", image: '/userlogo.png' }
      ]
    },
    {
      name: "BNY",
      seniors: [
        { name: "Charul", internship: "BNY", batch: "2021-2025", placement: "JPMC", experience: "Futureforce , Leetcode & Codeforces ", image: '/userlogo.png' },
        { name: "Aastha", internship: "BNY", batch: "2021-2025", placement: "Barclays", experience: "Futureforce, Microsoft Student Ambassador", image: '/userlogo.png' },
        { name: "Rashi", internship: "BNY", batch: "2021-2025", placement: "Barclays", experience: "Adobe Career Academy", image: '/userlogo.png' },
        { name: "Swasti", internship: "Siemens", batch: "2022-2026", placement: "BNY", experience: "JPMC CFG", image: '/userlogo.png' }
      ]
    },
    {
      name: "JPMC",
      seniors: [
        { name: "Harshita Prachi", internship: "Visa", batch: "2021-2025", placement: "JPMC", experience: "CFG",  image: '/userlogo.png' },
        { name: "Kashika", internship: "Flipkart", batch: "2021-2025", placement: "JPMC", experience: "CFG , Event Coordinator at Tech Fest", image: '/userlogo.png' }
      ]
    },
    {
      name: "Goldman Sachs",
      seniors: [
        { name: "Janhavi", internship: "Barclays", batch: "2021-2025", placement: "Goldman Sachs", experience: "Google WE",  image: '/userlogo.png' },
        { name: "Manya", internship: "Barclays", batch: "2021-2025", placement: "Goldman Sachs", experience: "Futureforce", image: '/userlogo.png' },
        { name: "Khushi", internship: "Cisco", batch: "2021-2025", placement: "Goldman Sachs", experience: "JPMC CFG",  image: '/userlogo.png' }
      ]
    },
    {
      name: "Adobe",
      seniors: [
        { name: "Isha", internship: "Visa", batch: "2021-2025", placement: "Adobe", experience: "Adobe Career Academy , Campus Ambassador for Tech Companies",  image: '/userlogo.png' },
        { name: "Priyanshi", internship: "Flipkart", batch: "2021-2025", placement: "Adobe", experience: "Azure Cloud Certifications",  image: '/userlogo.png' }
      ]
    },
    {
      name: "Visa",
      seniors: [
        { name: "Jiya", internship: "Amazon", batch: "2021-2025", placement: "Visa", experience: "Google WE",  image: '/userlogo.png' }
      ]
    },
    {
      name: "Barclays",
      seniors: [
        { name: "Manya", internship: "Barclays", batch: "2021-2025", placement: "Goldman Sachs", experience: "Futureforce", image: '/userlogo.png' }
      ]
    },
    {
      name: "American Expressway",
      seniors: [
        { name: "Srishti", internship: "American Expressway", batch: "2022-2026", placement: "Lenskart", experience: "Flipkart GWC", image: '/userlogo.png' },
        { name: "Smriti", internship: "BNY", batch: "2022-2026", placement: "American Expressway", experience: "Futureforce",  image: '/userlogo.png' }
      ]
    },
    {
      name: "Salesforce",
      seniors: [
        { name: "Aarushi", internship: "Salesforce", batch: "2022-2026", placement: "Salesforce", experience: "Google WE , AI/ML Research Internship", image: '/userlogo.png' }
      ]
    },
    {
      name: "Myntra",
      seniors: [
        { name: "Sana", internship: "Adobe", batch: "2022-2026", placement: "Myntra", experience: "JPMC CFG", image: '/userlogo.png' }
      ]
    },
    {
      name: "Wipro",
      seniors: [
        { name: "Tina", internship: "UBS", batch: "2022-2026", placement: "Wipro", experience: "Futureforce", image: '/userlogo.png' }
      ]
    },
    {
      name: "Paytm",
      seniors: [
        { name: "Diya", internship: "Walmart", batch: "2022-2026", placement: "Paytm", experience: "Futureforce , Certified Ethical Hacker (CEH)", image: '/userlogo.png' }
      ]
    }
  ];

  const handleSearch = () => {
    const filtered = companies.filter(company =>
      company.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setSearchResults(filtered);
  };

  const handleCompanyClick = (company) => {
    setExpandedCompany(expandedCompany === company.name ? null : company.name);
    onSelectContact(company.seniors, company.name);
    setSelectedCompany(company.name); // Set the selected company here
  };

  return (
    <div className="sidebar">
      <img src="/anvaya-logo.png" alt="Anvaya Logo" className="logo" />

      {/* 🔍 Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for Companies"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {/*  Yellow Search Button */}
      <button className="search-button" onClick={handleSearch}>Search</button>

      {/*  Companies Folder */}
      <div className="folder" onClick={() => setShowCompanies(!showCompanies)}>
        📂 <span>COMPANIES</span>
      </div>

      {/* Search Results Display */}
      {searchResults.length > 0 && (
        <div className="companies-list">
          {searchResults.map((company, index) => (
            <div key={index}>
              <div
                className={`company ${selectedCompany === company.name ? 'highlight' : ''}`}
                onClick={() => handleCompanyClick(company)}
              >
                🏢 {company.name}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Company List */}
      {showCompanies && (
        <div className="companies-list">
          {companies.map((company, index) => (
            <div key={index}>
              <div
                className={`company ${selectedCompany === company.name ? 'highlight' : ''}`}
                onClick={() => handleCompanyClick(company)}
              >
                🏢 {company.name}
              </div>
              {expandedCompany === company.name && (
                <div className="seniors-list">
                  {company.seniors.map((senior, i) => (
                    <div key={i} className="contact" onClick={() => onSelectContact(senior)}>
                      <img src={senior.image} alt={senior.name} className="contact-icon" />
                      <span><strong>{senior.name}</strong></span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SidebarP;
