import { useContext } from 'react';
import { NameContext } from '../contexts/NameContext';

const Profilegrandchild = () => {
  const { name } = useContext(NameContext);

  return (
    <div>
      <p>
        I'm the ProfileGrandChild of Profile, that means i'm the child of ProfileChild <span className="user-name">{name}</span>
      </p>
    </div>
  );
};

export default Profilegrandchild;
