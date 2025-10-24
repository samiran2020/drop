import React from 'react';
import {AppStackParamList} from '../../utils/types';
import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';
import LoginScreen from '../AuthScreen/LoginScreen';
import SignupScreen from '../AuthScreen/SignupScreen';
import HomeScreen from '../HomeScreen/HomeScreen';
import Home from '../HomeScreen/Home';
import ProductListing from '../Product/ProductListing';

// import {
//   DrawerLayoutAndroid,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';


// import {useBackground} from '../../layout/background-context';
// import {useSafeAreaInsets} from 'react-native-safe-area-context';
import SplashScreen from '../SplashScree/SplashScreen';

const Stack = createNativeStackNavigator<AppStackParamList>();
// type NavigationProp = NativeStackNavigationProp<AppStackParamList>;
// function DrawerContent({
//   drawer,
// }: {
//   drawer: React.RefObject<DrawerLayoutAndroid>;
// }) {
//   const navigation = useNavigation<NavigationProp>();
//   return (
//     <View style={[styles.navigationContainer]}>
//       <TouchableOpacity
//         onPress={() => drawer.current?.closeDrawer()}
//         style={[
//           styles.toggelbutton,
//           {width: 50, height: 50, position: 'absolute', top: 10, right: 0},
//         ]}>
//         <Feather name="x-circle" size={Size.md} />
//       </TouchableOpacity>
//       <View style={{display: 'flex', flexDirection: 'column', gap: 6}}>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}
//           onPress={() => {
//             navigation.navigate('Home');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             Home
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}
//           onPress={() => {
//             navigation.navigate('NetajiScreen');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             Netaji
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}
//           onPress={() => {
//             navigation.navigate('NrbScreen');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             NRB
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}
//           onPress={() => {
//             navigation.navigate('NewsScreen');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             News & Event
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}
//           onPress={() => {
//             navigation.navigate('VirtualTour');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             Virtual Tour
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}
//             onPress={() => {
//               navigation.navigate('NrbArchive');
//               drawer.current?.closeDrawer();
//             }}>
//             NRB Archives
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{paddingHorizontal: 20}}
//           onPress={() => {
//             navigation.navigate('BuyticketScreen');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             Museum Ticket
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{
//             borderBottomColor: '#EEEEEE',
//             borderBottomWidth: 1,
//             paddingHorizontal: 20,
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}
//             onPress={() => {
//               navigation.navigate('DonationScreen');
//               drawer.current?.closeDrawer();
//             }}>
//             Donation
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={{paddingHorizontal: 20}}
//           onPress={() => {
//             navigation.navigate('ContactScreen');
//             drawer.current?.closeDrawer();
//           }}>
//           <Text
//             style={{
//               fontSize: Size.md,
//               color: Colors.black,
//               fontFamily: FontsPrimery.regular,
//               marginBottom: 15,
//             }}>
//             Contacts
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

const MainScreen = () => {
  // const drawer = useRef<DrawerLayoutAndroid>(null);
  // const {bgColor} = useBackground();
  // const navigation = useNavigation<any>();
  // const insets = useSafeAreaInsets();
  return (
    // <DrawerLayoutAndroid
    //   ref={drawer}
    //   drawerWidth={300}
    //   drawerPosition="left"
    //   renderNavigationView={() => <DrawerContent drawer={drawer} />}>
    //   <View
    //     style={[
    //       styles.menuButton,
    //       {backgroundColor: bgColor, paddingTop: insets.top + 10},
    //     ]}>
    //     <View style={styles.toggelbutton}>
    //       <TouchableOpacity onPress={() => drawer.current?.openDrawer()}>
    //         <Image
    //           // source={require('././src/assets/images/align-left.png')}
    //           source={require('../../assets/images/align-left.png')}
    //           style={styles.imageIcon}
    //         />
    //       </TouchableOpacity>
    //       <Text style={styles.logoText}>Netaji Research Bureau</Text>
    //     </View>
    //     <TouchableOpacity
    //       onPress={() => navigation.navigate('DonationScreen')}
    //       style={[
    //         styles.toggelbutton,
    //         {
    //           backgroundColor: Colors.yellow,
    //           paddingHorizontal: 5,
    //           borderRadius: 4,
    //           height: 28,
    //         },
    //       ]}>
    //       <Text style={styles.donationtext}>Donation</Text>
    //       {/* <Image source={require('./src/assets/images/solidarity.png')} style={ styles.donationIcon}/> */}
    //     </TouchableOpacity>
    //   </View>
    // </DrawerLayoutAndroid>
    <Stack.Navigator initialRouteName="SplashScreen">
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SignupScreen"
          component={SignupScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ProductListing"
          component={ProductListing}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
  );
};
export default MainScreen;
