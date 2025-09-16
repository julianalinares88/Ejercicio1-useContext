import { useContext } from 'react';
import { NameContext } from '../contexts/NameContext';

const Footer = () => {
  const { name } = useContext(NameContext);

  return (
    <div>
      <h2>You're on the Footer, <span className="user-name">{name}</span> 👋</h2>
    </div>
  );
};

export default Footer;
