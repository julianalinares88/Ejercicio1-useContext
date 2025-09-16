import { useContext } from 'react';
import { NameContext } from '../contexts/NameContext';
import Profilechild from './Profilechild';

const Profile = () => {
  const { name } = useContext(NameContext);

  return (
    <div>
      <p>Profile of <span className="user-name">{name}</span></p>
      <Profilechild />
    </div>
  );
};

export default Profile;
