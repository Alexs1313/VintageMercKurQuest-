import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MerckurEntryScreen from './components/MerckurEntryScreen';
import MerckurHomeScreen from './components/MerckurHomeScreen';
import MerckurInformationScreen from './components/MerckurInformationScreen';
import MerckurFactsAndSecretsScreen from './components/MerckurFactsAndSecretsScreen';
import MerckurLoader from './components/MerckurLoader';
import { MerckurContextProvider } from './components/store/MerckurStore';
import MerckurPopularPlacesScreen from './components/MerckurPopularPlacesScreen';
import MerckurSavedScreens from './components/MerckurSavedScreens';
import MerckurCardDetails from './components/MerckurCardDetails';
import MerckurMapWithPlaces from './components/MerckurMapWithPlaces';
import { useEffect, useState } from 'react';

const Stack = createStackNavigator();

const App = () => {
  const [startMerckurLoader, setStartMerckurLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setStartMerckurLoader(true);
    }, 5000);
  }, []);

  return (
    <NavigationContainer>
      <MerckurContextProvider>
        {startMerckurLoader ? (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="MerckurEntryScreen"
              component={MerckurEntryScreen}
            />
            <Stack.Screen
              name="MerckurHomeScreen"
              component={MerckurHomeScreen}
            />
            <Stack.Screen
              name="MerckurInformationScreen"
              component={MerckurInformationScreen}
            />
            <Stack.Screen
              name="MerckurFactsAndSecretsScreen"
              component={MerckurFactsAndSecretsScreen}
            />
            <Stack.Screen
              name="MerckurPopularPlacesScreen"
              component={MerckurPopularPlacesScreen}
            />
            <Stack.Screen
              name="MerckurSavedScreens"
              component={MerckurSavedScreens}
            />
            <Stack.Screen
              name="MerckurCardDetails"
              component={MerckurCardDetails}
            />
            <Stack.Screen
              name="MerckurMapWithPlaces"
              component={MerckurMapWithPlaces}
            />
          </Stack.Navigator>
        ) : (
          <MerckurLoader />
        )}
      </MerckurContextProvider>
    </NavigationContainer>
  );
};

export default App;
