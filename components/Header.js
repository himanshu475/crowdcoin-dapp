import React from 'react';
import { Menu, Icon } from 'semantic-ui-react';
import { Link } from '../routes'; // Ensure this path is correct

const Header = () => {
  return (
    <Menu 
      inverted 
      style={{ 
        marginTop: '20px', 
        background: 'rgba(0, 0, 0, 0.7)', 
        backdropFilter: 'blur(15px)', 
        border: '1px solid rgba(0, 210, 255, 0.3)',
        borderRadius: '16px'
      }}
    >
      {/* 1. Logo redirects to Home Page */}
      <Link route="/">
        <a className="item" style={{ fontSize: '1.4rem', color: '#00d2ff', fontWeight: 'bold' }}>
          <Icon name="ethereum" size="large" style={{ color: '#00d2ff', marginRight: '10px' }} />
          CrowdCoin
        </a>
      </Link>

      <Menu.Menu position="right">
        {/* 2. "Explore" also goes to Home Page */}
        <Link route="/">
          <a className="item" style={{ color: '#fff' }}>Explore</a>
        </Link>
        
        {/* 3. Plus Icon goes to the New Campaign page */}
        <Link route="/campaigns/new">
          <a className="item">
            <Icon name="add circle" style={{ color: '#00d2ff', fontSize: '1.2rem' }} />
          </a>
        </Link>
      </Menu.Menu>
    </Menu>
  );
};

export default Header;