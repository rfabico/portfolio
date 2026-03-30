import React from 'react';
import data from '../static/data';

function Introduction() {
  return (
    <div id='About' className="hero-section">
      <div className="hero-container">
        <div className="hero-spacer"></div>
        <div className="hero-card">
          <h1 className="hero-title">
            Hi, <br />I'm <span className="hero-accent">{data.name}</span> <br />
            {data.occupation}
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Introduction;