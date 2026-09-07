import React, { createContext, useContext, useState, ReactNode } from 'react';

const TabBarContext = createContext<{
  isTabBarVisible: boolean;
  setIsTabBarVisible: (visible: boolean) => void;
}>({
  isTabBarVisible: true,
  setIsTabBarVisible: () => {},
});

export function TabBarProvider({ children }: { children: ReactNode }) {
  const [isTabBarVisible, setIsTabBarVisible] = useState(true);
  return (
    <TabBarContext.Provider value={{ isTabBarVisible, setIsTabBarVisible }}>
      {children}
    </TabBarContext.Provider>
  );
}

export const useTabBarVisibility = () => useContext(TabBarContext);