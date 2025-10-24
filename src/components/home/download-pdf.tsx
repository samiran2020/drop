import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import RNBlobUtil from 'react-native-blob-util';
import Toast from 'react-native-toast-message';
import {Colors} from '../../utils/colors';
import {Size} from '../../utils/fontSize';
import {FontsPrimery} from '../../constants';
import Feather from 'react-native-vector-icons/Feather';
import {useLazyGetAllHeaderslistQuery} from '../../features/baseApi';

const FileDownloader = () => {
  const [getAllHeaderslist, {isLoading}] = useLazyGetAllHeaderslistQuery();

  const showToast = (type: 'success' | 'error', text: string) => {
    Toast.show({
      type,
      text1: text,
      visibilityTime: 3000,
    });
  };

  const getFileNameFromUrl = (url: string): string => {
    return url.substring(url.lastIndexOf('/') + 1);
  };

  const handleView = async () => {
    try {
      const res = await getAllHeaderslist().unwrap();
      const fileUrl = res?.data?.pictorialPdf;

      if (fileUrl) {
        const fileName = getFileNameFromUrl(fileUrl);
        await downloadFile(fileUrl, fileName);
      }
    } catch (err) {
      console.error('Error fetching or downloading file:', err);
      showToast('error', 'Something went wrong while downloading the file.');
    }
  };

  const downloadFile = async (fileUrl: string, name: string) => {
    try {
      const path = `${RNBlobUtil.fs.dirs.DownloadDir}/${name}`;
      Toast.show({
        type: 'info',
        text1: 'Download Started',
        autoHide: true,
      });

      RNBlobUtil.config({
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: name,
          description: 'Downloading file...',
          mime: 'application/pdf',
          path: path,
          mediaScannable: true,
        },
      })
        .fetch('GET', fileUrl)
        .then(res => {
          console.log('File saved to:', res.path());
          Toast.show({
            type: 'success',
            text1: 'Downloaded successfully!',
          });
        })
        .catch(err => {
          console.error('Download failed:', err);
          Toast.show({
            type: 'error',
            text1: 'Download failed',
          });
        });
    } catch (err) {
      console.error('Download error:', err);
      showToast('error', 'Download failed.');
    }
  };

  return (
    // <View style={styles.container}>
    <TouchableOpacity
      disabled={isLoading}
      onPress={handleView}
      style={styles.linkButton}>
      <Text style={styles.buttonText}>Read a Pictorial History</Text>
      {isLoading ? (
        <ActivityIndicator size="small" color={Colors.white} />
      ) : (
        <View style={styles.buttonArrow}>
          <Feather name="arrow-right" size={15} color={Colors.white} />
        </View>
      )}
    </TouchableOpacity>

    //   <Modal visible={loading} transparent animationType="fade">
    //     <View style={styles.modalOverlay}>
    //       <View style={styles.modalContent}>
    //         <ActivityIndicator size="large" color="#007BFF" />
    //         <Text style={styles.progressText}>
    //           Downloading... {progress.toFixed(0)}%
    //         </Text>
    //       </View>
    //     </View>
    //   </Modal>

    //   <Toast />
    // </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  progressText: {
    marginTop: 15,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    width: 250,
  },
  linkButton: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    gap: 5,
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
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});

export default FileDownloader;
