/* eslint-disable react-native/no-inline-styles */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {RefreshControl, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import React, { useCallback, useState } from 'react';
import { Fonts, FontsSecondary} from '../../constants';
import { Size } from '../../utils/fontSize';
import {Colors} from '../../utils/colors';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import PhoneInputBox from '../../components/Countrypicker/CountryPicker';



const width = Dimensions.get('window').width;

const LoginScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = React.useState(false);
    const onLoading = useCallback(() => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }, []);
  function onRefresh(): void {
    throw new Error('Function not implemented.');
  }

const [isFocused, setIsFocused] = useState(false);

  return (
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
          <View style={styles.innerBody}>
            <TouchableOpacity onPress={() => console.log('Pressed')} style={styles.backButton}>
              <Feather name="arrow-left" size={24} color={Colors.black}/>
            </TouchableOpacity>
            <Text style={styles.headingTitle}>Enter Phone number for verification</Text>
            <Text style={styles.subheadingTitle}>This number will be used for ride or food  related communication. You shall receive
an SMS with code for verification.</Text>
            <PhoneInputBox/>
            <View  style={styles.actionContent}>
              <TouchableOpacity style={styles.cmnButton} onPress={() => {navigation.navigate('ProductListing');}}>
                  <Text style={styles.buttonText}>NEXT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    position: 'relative',
    paddingTop:15,
  },
  innerBody:{
    paddingHorizontal:24,
    flex: 1,
  },
  backButton:{
    backgroundColor:'transparent',
    color:Colors.black,
    textAlign:'left',
    display:'flex',
    alignItems:'flex-start',
    padding:0,
    margin:0,
    marginVertical:20,
  },
  headingTitle:{
    textAlign:'left',
    fontFamily:FontsSecondary.Bold,
    fontSize:Size.mmd,
    lineHeight:34,
    color:Colors.darkGrey,
    marginBottom:15,
  },
  subheadingTitle:{
    textAlign:'left',
    fontFamily:FontsSecondary.regular,
    fontSize:Size.sm,
    marginBottom:20,
  },
 input: {
    height:50,
    borderWidth:2,
    padding: 10,
    marginTop:37,
    maxHeight:50,
    borderRadius:10,
    fontSize:Size.sm,
    fontFamily:FontsSecondary.regular,
    color:Colors.darkGrey,
  },
  actionContent:{
    marginTop:'auto',
    marginBottom:30,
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
});

function setIsLoading(arg0: boolean) {
  throw new Error('Function not implemented.');
}
