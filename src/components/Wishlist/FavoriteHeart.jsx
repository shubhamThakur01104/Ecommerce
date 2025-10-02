import React, { useState, useEffect } from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa";
import wishlistStyles from "@/styles/wishlist.module.css";

const FavoriteHeart = ({ isFavorite, onClick }) => {
  const [animate, setAnimate] = useState(false);
  const [previousFavoriteState, setPreviousFavoriteState] = useState(isFavorite);

  // Trigger animation when isFavorite changes
  useEffect(() => {
    if (isFavorite !== previousFavoriteState) {
      setAnimate(true);
      setPreviousFavoriteState(isFavorite);
      const timer = setTimeout(() => {
        setAnimate(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isFavorite, previousFavoriteState]);

  const handleClick = (e) => {
    e.stopPropagation();
    setAnimate(true);
    const timer = setTimeout(() => {
      setAnimate(false);
    }, 600);
    onClick();
    return () => clearTimeout(timer);
  };

  return (
    <div 
      onClick={handleClick}
      className={animate ? (isFavorite ? `${wishlistStyles.heartFill} ${wishlistStyles.active}` : wishlistStyles.heartPop) : ""}
      style={{ display: 'inline-block', cursor: 'pointer' }}
    >
      {isFavorite ? 
        <FaHeart className={`${wishlistStyles.heartIcon} ${wishlistStyles.filled}`} /> : 
        <FaRegHeart className={`${wishlistStyles.heartIcon} ${wishlistStyles.outlined}`} />
      }
    </div>
  );
};

export default FavoriteHeart;