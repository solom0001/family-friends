'use client';
import useStore from '../store/Favorits';
import { FaRegStar } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';

const FavoritElememt = ({ id }) => {
  const { favorite, toggleFavorite } = useStore();
  console.log(favorite);

  if (favorite.includes(id)) {
    console.log('Favorite:', id);
    return <FaStar onClick={() => toggleFavorite(id)} />;
  } else {
    console.log('Not Favorite:', id);
    return <FaRegStar onClick={() => toggleFavorite(id)} />;
  }
};

export default FavoritElememt;
