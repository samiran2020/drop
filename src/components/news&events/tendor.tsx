import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {TendorData} from '../../types/event';
import moment from 'moment';
import {FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import {Colors} from '../../utils/colors';

type props = {
  item: TendorData;
};
const Tendor = ({item}: props) => {
  // const handleDownload = async (fileUrl?: string) => {
  //   if (!fileUrl) {
  //     Alert.alert('Error', 'No file available for download.');
  //     return;
  //   }

  //   if (!fileUrl.startsWith('http://') && !fileUrl.startsWith('https://')) {
  //     Alert.alert('Error', 'Invalid file URL.');
  //     return;
  //   }

  //   try {
  //     const path = RNFS.DocumentDirectoryPath + item.tenderTitle;

  //     const downloadResult = await RNFS.downloadFile({
  //       fromUrl: fileUrl,
  //       toFile: path,
  //       background: true, // Enable downloading in the background (iOS only)
  //       discretionary: true, // Allow the OS to control the timing and speed (iOS only)
  //       progress: res => {
  //         // Handle download progress updates if needed
  //         const progress = (res.bytesWritten / res.contentLength) * 100;
  //         console.log(`Progress: ${progress.toFixed(2)}%`);
  //       },
  //     }).promise;

  //     if (downloadResult.statusCode === 200) {
  //       Alert.alert('Success', `File downloaded: ${path}`);
  //     } else {
  //       Alert.alert('Error', 'Download failed.');
  //     }
  //   } catch (error: any) {
  //     Alert.alert('Error', `Download failed: ${error.message}`);
  //   }
  // };

  return (
    <View>
      <Text style={styles?.paragraph}>{item.tenderTitle}</Text>
      <Text>
        End Date:{' '}
        {item?.endDate
          ? moment(new Date(item?.endDate)).format('dd-MM-yyyy')
          : '-'}
      </Text>
      <Text>{item?.tenderDescription}</Text>
      <TouchableOpacity>
        <Text>Download</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Tendor;

const styles = StyleSheet.create({
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
});
