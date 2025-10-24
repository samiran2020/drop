/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import CountryPicker, { Country, CountryCode } from '@react-native-ohos/react-native-country-picker-modal';
import { Ionicons } from '@expo/vector-icons'; // expo install @expo/vector-icons
import { Fonts, FontsSecondary} from '../../constants';
import { Size } from '../../utils/fontSize';
import {Colors} from '../../utils/colors';
import Feather from 'react-native-vector-icons/Feather';

export default function PhoneInputBox() {
  const [countryCode, setCountryCode] = useState<CountryCode>('IN');
  const [country, setCountry] = useState<Country | null>(null);
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);

  const onSelect = (c: Country) => {
    setCountryCode(c.cca2);
    setCountry(c);
  };

  return (
    <View
      style={[
        styles.container,
        { borderColor: focused ? '#ff9800' : '#ddd' }, // animate border color
      ]}
    >
      {/* Country Picker */}
      <CountryPicker
        {...{
          countryCode,
          withFilter: true,
          withFlag: true,
          withCallingCode: true,
          withEmoji: false,
          onSelect,
        }}
        containerButtonStyle={styles.flagButton}
      />

      {/* Country Code */}
      <TextInput
        style={styles.code}
        editable={false}
        value={country?.callingCode ? `+${country.callingCode[0]}` : '+91'}
      />

      {/* Phone Input */}
      <TextInput
        style={styles.input}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {/* Clear Button */}
      {phone.length > 0 && (
        <TouchableOpacity onPress={() => setPhone('')}>
          <Feather name="x" size={20} color="#999" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd', // default gray
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
  },
  flagButton: {
    marginRight:0,
  },
  code: {
    fontSize: 16,
    marginRight: 6,
    color: '#000',
    width:40,
  },
  input: {
    flex: 1,
    fontSize:Size.sm,
    fontFamily:FontsSecondary.regular,
    color:Colors.darkGrey,
    lineHeight:22,
  },
});
