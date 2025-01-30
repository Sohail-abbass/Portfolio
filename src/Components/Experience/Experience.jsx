import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <div className="experience-container mt-4">
     <h2 className="tech-heading text-center py-3 px-4 rounded shadow-lg" style={{ backgroundColor: '#282c34', color: '#61DBFB' }}>
        Education and Experience
      </h2>
      <div className="content d-flex">
      <div className="line">hkj</div> 
      <div className="experience-cards-container">
        <div className="experience-card py-3">
    
            <h2 className='heading1'>Bachelors in Computer Science</h2>
            <h4 className='heading2'>Islamia University of Bahawalpur</h4>
            <span className='spanTag'>2022-2026</span>
          
        </div>

        <div className="experience-card py-3">
    
            <h2 className=' heading1'>Frontend Developer</h2>
            <h4 className='heading2'>Enigmatix Software House</h4>
            <span className='spanTag'>2023-2024</span>
        
        </div>

        <div className="experience-card py-3">
        
            <h2 className=' heading1'>Data Analyst</h2>
            <h4 className='heading2'>Lahore Medical Board</h4>
            <span className='spanTag'>2022-2023</span>
      
        </div>
      </div>
      </div>
     
    </div>
  );
};

export default Experience;
