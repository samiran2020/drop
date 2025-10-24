import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Size} from '../../utils/fontSize';
import {Colors} from '../../utils/colors';
import {FontsSecondary} from '../../constants';
import {EventData} from '../../types/event';
import {windowWidth} from '../../utils/utils';

type props = {
  item: EventData;
};

const getDateOnly = (isoString: string) => {
  const date = new Date(isoString);
  return `${date.getUTCDate().toString().padStart(2, '0')}-${(date.getUTCMonth() + 1)
    .toString()
    .padStart(2, '0')}-${date.getUTCFullYear()}`;
};
const PastEvent = ({item}: props) => {
  return (
    <TouchableOpacity onPress={console.clear} style={styles.container}>
      <View style={[styles.abouImageBox]}>
        <Image
          source={{
            uri: item.eventImage,
          }}
          style={styles.aboutImage}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.paragraph}>{item.eventName}</Text>
      <Text style={styles.paragraph}>
        Event Date: {item?.eventStart ? getDateOnly(item.eventStart) : 'N/A'} -{' '}
        {item?.eventEnd ? getDateOnly(item.eventEnd) : 'N/A'}
      </Text>
    </TouchableOpacity>
  );
};

export default PastEvent;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  abouImageBox: {
    width: '100%',
    marginTop: 15,
    height: 491,
    marginBottom: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
  },
  aboutImage: {
    objectFit: 'contain',
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  image: {
    width: windowWidth,
  },
});
