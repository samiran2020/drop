/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-native/no-inline-styles */
import {Text} from 'react-native';
import {View, Image, ImageSourcePropType, StyleSheet} from 'react-native';
import {Size} from '../../utils/fontSize';
import {Colors} from '../../utils/colors';
import {FontsPrimery, FontsSecondary} from '../../constants';

type PublicationProps = {title: string; book: ImageSourcePropType};

export const Publication = ({title, book}: PublicationProps) => (
  <View style={{marginRight: 15, alignItems: 'center', position: 'relative'}}>
    <View style={styles.bookImage}>
      <Image source={book} style={styles.book} />
    </View>
    <View style={styles.titleBody}>
      <Text
        style={[
          styles.paragraph,
          {
            marginTop: 10,
            textAlign: 'left',
            fontSize: 14,
            fontFamily: FontsPrimery.regular,
            flexWrap: 'wrap',
            lineHeight: 20,
          },
        ]}>
        {title}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  bookImage: {width: 167, height: 240, overflow: 'hidden', borderRadius: 8},
  book: {objectFit: 'cover', width: '100%', height: '100%'},
  titleBody: {
    position: 'absolute',
    zIndex: 1,
    bottom: 20,
    left: 15,
    width: '95%',
    paddingRight: 10,
    minHeight: 70,
  },
});
