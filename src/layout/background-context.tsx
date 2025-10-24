import React, {createContext, useState, useContext, ReactNode} from 'react';

// Define the context type
interface BackgroundContextType {
  bgColor: string;
  setBgColor: (color: string) => void;
}

// Provide default values to avoid TypeScript errors
const BackgroundContext = createContext<BackgroundContextType | undefined>(
  undefined,
);

interface BackgroundProviderProps {
  children: ReactNode; // Explicitly type 'children'
}

export const BackgroundProvider: React.FC<BackgroundProviderProps> = ({
  children,
}) => {
  const [bgColor, setBgColor] = useState('transparent');

  return (
    <BackgroundContext.Provider value={{bgColor, setBgColor}}>
      {children}
    </BackgroundContext.Provider>
  );
};

// Custom hook with error handling
export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
};
