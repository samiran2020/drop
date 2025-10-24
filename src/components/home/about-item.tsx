/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-native/no-inline-styles */
import {View, Image, ImageSourcePropType, StyleSheet} from 'react-native';

type aboutItemProps = {image: ImageSourcePropType};

export const AboutImage = ({image}: aboutItemProps) => (
  <View style={{marginRight: 15, alignItems: 'center'}}>
    <View style={styles.abouImageBox}>
      <Image source={image} style={styles.aboutImage} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  abouImageBox: {width: 282, height: 244},
  aboutImage: {objectFit: 'cover', width: '100%', height: '100%'},
});
