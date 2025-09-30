import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useState } from 'react';

export const StoreContext = createContext();

export const MerckurContextProvider = ({ children }) => {
  const [merckurSavedList, setMerckurSavedList] = useState([]);

  const saveMerckurLocation = async selPlc => {
    try {
      const stored = await AsyncStorage.getItem('merckur_saved_locations');
      let places = stored !== null ? JSON.parse(stored) : [];

      const updatedPlaces = [...places, selPlc];

      await AsyncStorage.setItem(
        'merckur_saved_locations',
        JSON.stringify(updatedPlaces),
      );
    } catch (e) {
      console.error('❌ Failed', e);
    }
  };

  const getMerckurLocation = async () => {
    try {
      const savedData = await AsyncStorage.getItem('merckur_saved_locations');
      const parsed = JSON.parse(savedData);

      if (parsed != null) {
        setMerckurSavedList(parsed);
      }
    } catch (error) {
      console.log('❌ Failed', error);
    }
  };

  const delMerckurLocation = async selPlc => {
    const jsonValue = await AsyncStorage.getItem('merckur_saved_locations');
    let data = jsonValue != null ? JSON.parse(jsonValue) : [];

    const filtered = data.filter(item => item.merckurid !== selPlc.merckurid);

    setMerckurSavedList(filtered);
    await AsyncStorage.setItem(
      'merckur_saved_locations',
      JSON.stringify(filtered),
    );
  };

  const value = {
    saveMerckurLocation,
    getMerckurLocation,
    delMerckurLocation,
    merckurSavedList,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export const useMerckurStore = () => {
  return useContext(StoreContext);
};
