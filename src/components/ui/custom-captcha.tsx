import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../utils/colors';

const CustomCaptcha = ({
  inputValue,
  setInputValue,
  captcha,
  generateCaptcha,
}: any) => {
  return (
    <View style={styles.container}>
      {/* CAPTCHA Display */}
      <View style={styles.captchaContainer}>
        <Text style={styles.captchaText}>{captcha}</Text>
        <TouchableOpacity
          onPress={generateCaptcha}
          style={styles.refreshButton}>
          <MaterialIcons name="refresh" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Input Field */}

      <TextInput
        placeholder="Enter Captcha"
        value={inputValue}
        onChangeText={setInputValue}
        style={styles.inputBox}
        placeholderTextColor="#000"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    gap:6,
  },
  captchaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 4,
  },
  captchaText: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 3,
    color: Colors.black,
    // textAlign: 'center',
    flex: 1,
    marginRight: 10,
    // Add blur effect with third-party libs if needed
  },
  refreshButton: {
    backgroundColor: '#000',
    padding: 6,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 32,
  },
  // input: {
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#e2e8f0',
  //   fontSize: 14,
  //   paddingVertical: 4,
  //   color: Colors.black,
  // },
  inputBox: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db', // light gray border
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 15,
    justifyContent: 'center',
    fontSize: 16,
    margin: 0,
  },
});

export default CustomCaptcha;
