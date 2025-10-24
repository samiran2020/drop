import React from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import MainScreen from './src/screens/MainScreen/MainScreen';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {persistor, store} from './src/store/store';
import {BackgroundProvider} from './src/layout/background-context';
import Toast from 'react-native-toast-message';
import {SafeAreaProvider} from 'react-native-safe-area-context';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <BackgroundProvider>
            <StatusBar
              barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />
            <SafeAreaProvider>
              <MainScreen />
              <Toast position="bottom" bottomOffset={20} />
            </SafeAreaProvider>
          </BackgroundProvider>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}

export default App;
