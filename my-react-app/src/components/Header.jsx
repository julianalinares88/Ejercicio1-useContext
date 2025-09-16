import { useContext, useState } from 'react';
import { NameContext } from '../contexts/NameContext';

const Header = () => {
  const { name, setName } = useContext(NameContext);
  const [inputValue, setInputValue] = useState('');

  const handleUpdate = () => {
    setName(inputValue);
  };

  return (
    <div>
      <h1>Welcome, <span className="user-name">{name}</span> 👋. I'm Header</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default Header;
