/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */

import {RefreshControl, ScrollView, StyleSheet, Text, View, TouchableOpacity, Button, Alert, SafeAreaView, StatusBar, Image, Dimensions} from 'react-native';
import {flexCol} from '../../utils/styles';
import {Colors} from '../../utils/colors';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppStackParamList} from '../../utils/types';
import LoadingScreen from '../../components/ui/LoadingScreen';
import {useCallback, useEffect, useState} from 'react';
import LoginScreen from '../AuthScreen/LoginScreen';
import React from 'react';
import { Carousel } from 'react-native-basic-carousel';
import { Fonts, FontsSecondary} from '../../constants';
import { Size } from '../../utils/fontSize';
import { useNavigation } from '@react-navigation/native';

const width = Dimensions.get('window').width;

const data = [
  {
    sliderTitle: 'Book Your Ride in Seconds',
    slidersubTitle: 'Safe • Fast • Affordable. Get where you need to go with just one tap.',
    sliderImage: require('../../assets/images/slider.jpg'),
    index: 1,
  },
  {
    sliderTitle: 'Track Your Order Live',
    slidersubTitle: 'Know exactly when your food will arrive with real-time order tracking.',
    sliderImage: require('../../assets/images/slider2.jpg'),
    index: 1,
  },
];

type NavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'SplashScreen'
>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const Splash = () => {
  return (
    <View style={styles.container}>
      <View style={styles.splashBody}>
        <Image
          source={require('../../assets/images/logoicon.png')}
          style={{width:106, height:106,objectFit:'contain', marginBottom:14}}
        />
        <Text style={styles.logoText}>Drop</Text>
      </View>
    </View>
  );
};

// const SplashScreen = ({navigation, route}: Props) => {
//   console.log(navigation, route);
//    const [isLoading, setIsLoading] = useState(false);

//   const onLoading = useCallback(() => {
//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);
//   }, []);

//   return (
//     <View
//       style={[
//         flexCol,
//         {
//           flex: 1,
//           backgroundColor: Colors.lightGray,
//         },
//       ]}>
//       {isLoading ? (
//         <Splash/>
//       ) : (
//         <ScrollView
//           contentContainerStyle={styles.contentContainer}
//           nestedScrollEnabled={true}
//         >
//           <WelcomeScreen/>
//         </ScrollView>
//       )}
//     </View>
//   );
// };

const SplashScreen = ({ navigation, route }: Props) => {
  const [isLoading, setIsLoading] = useState(true); // ✅ Start as true
const [refreshing, setRefreshing] = React.useState(false);
  const onLoading = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  // ✅ Run once on mount
  useEffect(() => {
    onLoading();
  }, [onLoading]);

    const onRefresh = React.useCallback(() => {
      setRefreshing(true);
      setTimeout(() => {
        setRefreshing(false);
      }, 4000);
    }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.lightGray,
      }}
    >
      {isLoading ? (
        <Splash />
      ) : (
          <SafeAreaView style={[styles.container]}>
            <StatusBar
              backgroundColor="transparent"
              translucent={true}
              barStyle="dark-content"
            />
            <ScrollView
              contentContainerStyle={styles.container}
              nestedScrollEnabled={true}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  style={{backgroundColor: 'transparent'}}
                />
              }
            >
              <WelcomeScreen />
            </ScrollView>
        </SafeAreaView>
      )}
   </View>
);
};

const WelcomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  return (
    <View  style={styles.container}>
      <View style={styles.carosulSSlider}>
        <Carousel
          data={data}
          paginationColor="#EDAF10"
          renderItem={({item, index}) => <View style={styles.sliderBody}>
            <View style={styles.sliderContent}>
                <Image
                  source={item.sliderImage}
                  style={styles.sliderImage}
                />
                <Text style={styles.Heading}>{item.sliderTitle}</Text>
                <Text style={styles.subHeading}>
                  {item.slidersubTitle}
                </Text>
            </View>
          </View>}
          itemWidth={width}
          pagination
          autoplay
        />
      </View>
      <View style={styles.contentSection}>
        <View>
          <Text style={styles.contentHeading} >Hello</Text>
          <Text style={styles.contentHeading} >Welcome Back!</Text>
          <Text style={styles.contentsubHeading}>Have a better sharing experience</Text>
        </View>
        <View  style={styles.actionContent}>
          <TouchableOpacity style={styles.cmnButton} onPress={() => {navigation.navigate('LoginScreen');}}>
              <Text style={styles.buttonText}>Continue with phone number</Text>
          </TouchableOpacity>
          <Text style={styles.copyRightText}>
            By continuing, youa gree that you have reed and accept our <TouchableOpacity ><Text style={styles.linkText}>T&Cs</Text></TouchableOpacity> and <TouchableOpacity><Text style={styles.linkText}>Privacy Policy</Text></TouchableOpacity>
          </Text>
        </View>
      </View>
    </View>
  );
};



export default SplashScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    position: 'relative',
  },
  splashBody:{
    backgroundColor:Colors.primary,
    justifyContent:'center',
    alignItems:'center',
    flex:1,
  },
  logoText:{
    textAlign:'center',
    fontFamily:FontsSecondary.Bold,
    fontSize:40,
    color:Colors.white,
    textTransform:'uppercase',
  },
  carosulSSlider:{
    flex:4,
    backgroundColor:Colors.white,
    justifyContent:'center',
    alignItems:'center',
    padding:20,
    textAlign:'center',
  },
  contentSection:{
    flex:2,
    justifyContent:'center',
    textAlign:'center',
    padding:25,
  },
  sliderImage:{
    width: width * 0.9,
  },
  sliderBody:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    paddingHorizontal:25,
    textAlign:'center',
  },
  sliderContent:{
    alignContent:'center',
    alignSelf:'center',
    textAlign:'center',
  },
  Heading:{
    textAlign:'center',
    fontFamily:FontsSecondary.Bold,
    fontSize:Size.md,
  },
  subHeading:{
    textAlign:'center',
    fontFamily:FontsSecondary.regular,
    fontSize:Size.xs,
  },
  contentHeading:{
    fontFamily:FontsSecondary.Bold,
    fontSize:Size.lg,
    lineHeight:35,
  },
  contentsubHeading:{
    fontFamily:FontsSecondary.regular,
    fontSize:Size.sm,
  },
  actionContent:{
    paddingTop:43,
  },
  cmnButton:{
    marginBottom:10,
    paddingHorizontal:20,
    paddingVertical:10,
    backgroundColor:Colors.primary,
    height:55,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:10,

  },
  buttonText:{
    fontFamily:FontsSecondary.regular,
    fontSize:18,
    color:Colors.white,
    textTransform:'uppercase',
  },
  copyRightText:{
     fontFamily:FontsSecondary.regular,
    fontSize:13,
    color:Colors.gray,
    alignItems:'center',
  },
  linkText:{
    color:Colors.primary,
    lineHeight:16,
    position:'relative',
    top:3,
  },
});
