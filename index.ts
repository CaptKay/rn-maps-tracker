import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
import { LogBox } from 'react-native';

// Suppress the "SafeAreaView has been deprecated" warning
// caused by react-native@0.81.5 internals (Button, LogBox, etc.)
LogBox.ignoreLogs(['SafeAreaView has been deprecated']);

registerRootComponent(App);
