import { useContext } from 'react';
import { NameContext } from '../contexts/NameContext';
import Profilegrandchild from './Profilegrandchild';

const Profilechild = () => {
  const { name } = useContext(NameContext);

  return (
    <div>
      <p>I'm the ProfileChild of the Profile of <span className="user-name">{name}</span></p>
      <Profilegrandchild />
    </div>
  );
};

export default Profilechild;
