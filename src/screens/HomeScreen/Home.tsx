/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
  TouchableOpacity,
  Image,
  FlatList,
  Animated,
  Linking,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {Colors} from '../../utils/colors';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import LinearGradient from 'react-native-linear-gradient';

import {WebView} from 'react-native-webview';
import {useBackground} from '../../layout/background-context';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppStackParamList} from '../../utils/types';
import {Item} from '../../components/home/item';
import {AboutImage} from '../../components/home/about-item';
import {Publication} from '../../components/home/publication-item';
import {About, Books, DATA, webBaseUrl} from '../../utils/constant';
import FileDownloader from '../../components/home/download-pdf';
import { windowHeight } from '../../utils/utils';

type NavigationProp = NativeStackNavigationProp<AppStackParamList, 'Home'>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const Home = ({navigation}: Props) => {
  const {height} = useWindowDimensions();
  const {setBgColor} = useBackground();
  const scrollY = useRef(new Animated.Value(0)).current;
  scrollY.addListener(({value}) => {
    setBgColor(value > 50 ? '#000' : 'transparent');
  });

  useEffect(() => {
    setBgColor('transparent');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const handleRouting = (link: string) => {
  //   const url = `${webBaseUrl}/${link}`;
  //   Linking.openURL(url).catch(err =>
  //     console.error('Failed to open URL:', err),
  //   );
  // };

  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="light-content"
      />
      <View style={[styles.body]}>
        <Text > home screen</Text>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
  },
body:{
  backgroundColor:Colors.white,
  flex:1,
  justifyContent:'center',
  alignItems:'center',
},
  linearGradient: {
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
  },
  headingText: {
    fontSize: Size.lg,
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    marginBottom: 15,
    textTransform: 'capitalize',
  },
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  CmnButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.yellow,
    padding: 8,
    borderRadius: 5,
    marginTop: 20,
  },
  cmnbuttonText: {
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    fontSize: Size.sm,
  },
  // banner section css
  banner: {
    backgroundColor: Colors.black,
    width: '100%',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 60,
  },
  bannerCaption: {
    width: '100%',
    position: 'relative',
    zIndex: 1,
    paddingHorizontal: 20,
  },
  linkButton: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.yellow,
    fontSize: Size.xs,
    fontFamily: FontsPrimery.regular,
    letterSpacing: 1,
  },
  buttonArrow: {
    width: 30,
    height: 30,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255, 255, 0.3)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  image: {
    objectFit: 'cover',
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 0,
  },
  bannerPrimaryText: {
    fontSize: Size.Xl,
    color: Colors.white,
    marginBottom: 10,
    fontFamily: FontsPrimery.regular,
    letterSpacing: 1,
  },
  bannerSecondaryText: {
    fontSize: Size.md,
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
  },
  // about section css
  aboutSection: {paddingVertical: 50},
  // gallerysection css
  galleryBody: {
    display: 'flex',
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  galleryImageBox: {width: '100%', height: 205},
  galleryImage: {objectFit: 'cover', width: '100%', height: '100%'},
  // link section css
  linkSection: {
    paddingHorizontal: 10,
    paddingVertical: 50,
    backgroundColor: Colors.black,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderColor: Colors.yellow,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkIcon: {width: 40, height: 40, objectFit: 'cover'},
  // All publications section css
  publications: {paddingVertical: 30},
  webview: {
    width: '100%',
    height: 225,
  },
  // museum section css
  museum: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  museumImage: {
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 192,
    width: '100%',
    marginTop: 10,
    borderRadius: 6,
    overflow: 'hidden',
  },
  imageMuseum: {
    objectFit: 'cover',
    width: '100%',
    height: '100%',
  },
});
