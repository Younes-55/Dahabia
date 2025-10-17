import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';

interface RatingContextType {
  userRatings: { [key: number]: number };
  rateProduct: (productId: number, rating: number) => void;
  getUserRating: (productId: number) => number;
}

const RatingContext = createContext<RatingContextType>({
  userRatings: {},
  rateProduct: () => {},
  getUserRating: () => 0,
});

export const useRating = () => useContext(RatingContext);

interface RatingProviderProps {
  children: ReactNode;
}

export const RatingProvider: React.FC<RatingProviderProps> = ({ children }) => {
  const [userRatings, setUserRatings] = useState<{ [key: number]: number }>(() => {
    try {
      const localData = localStorage.getItem('userRatings');
      return localData ? JSON.parse(localData) : {};
    } catch (error) {
      console.error("Could not parse user ratings from localStorage", error);
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('userRatings', JSON.stringify(userRatings));
  }, [userRatings]);

  const rateProduct = (productId: number, rating: number) => {
    setUserRatings(prevRatings => ({
      ...prevRatings,
      [productId]: rating,
    }));
  };

  const getUserRating = (productId: number): number => {
    return userRatings[productId] || 0;
  };

  return (
    <RatingContext.Provider value={{ userRatings, rateProduct, getUserRating }}>
      {children}
    </RatingContext.Provider>
  );
};
