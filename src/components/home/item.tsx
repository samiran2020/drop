/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-native/no-inline-styles */
import {
  Text,
  View,
  Image,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {Colors} from '../../utils/colors';
import {Size} from '../../utils/fontSize';
import {FontsSecondary} from '../../constants';
import {webBaseUrl} from '../../utils/constant';

type ItemProps = {
  title: string;
  icon: ImageSourcePropType;
  link: string;
  isWithInApp: boolean;
  navigation: any;
};
export const Item = ({
  title,
  icon,
  link,
  isWithInApp,
  navigation,
}: ItemProps) => {
  const handleRouting = () => {
    if (isWithInApp) {
      navigation?.navigate(link);
    } else {
      const url = `${webBaseUrl}/${link}`;
      Linking.openURL(url).catch(err =>
        console.error('Failed to open URL:', err),
      );
    }
  };

  return (
    <TouchableOpacity
      style={{marginRight: 15, alignItems: 'center'}}
      onPress={handleRouting}>
      <View style={styles.iconBox}>
        <Image source={icon} style={styles.linkIcon} />
      </View>
      <Text
        style={[
          styles.paragraph,
          {marginTop: 10, textAlign: 'center', fontSize: 14},
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  linkIcon: {width: 40, height: 40, objectFit: 'cover'},
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderColor: Colors.yellow,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
