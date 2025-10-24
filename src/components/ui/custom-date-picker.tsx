/* eslint-disable @typescript-eslint/no-shadow */
import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Modal} from 'react-native';
import DatePicker, {
  DateType,
  useDefaultStyles,
} from 'react-native-ui-datepicker';
import {Colors} from '../../utils/colors';
import {Pressable} from 'react-native';

const DateInputTouchable = ({
  date,
  setDate,
}: {
  date: Date | null;
  setDate: any;
}) => {
  const [open, setOpen] = useState(false);
  const defaultStyles = useDefaultStyles();

  return (
    <View style={styles.container}>
      {/* Touchable that looks like a TextInput */}
      <TouchableOpacity style={styles.inputBox} onPress={() => setOpen(true)}>
        <Text style={styles.inputText}>
          {date ? date.toDateString() : 'Select Date'}
        </Text>
      </TouchableOpacity>

      {/* Modal with DatePicker */}
      <Modal visible={open} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <DatePicker
              mode="single"
              date={date || new Date()}
              onChange={({date}) => {
                setDate(date);
                setOpen(false);
              }}
              styles={defaultStyles}
              minDate={new Date()}
              disabledDates={(date: DateType) => {
                const d = new Date(date as any); // force convert to Date
                return d.getDay() === 1; // disable Mondays
              }}
            />
            <Pressable
              style={styles.closeButton}
              onPress={() => setOpen(false)}>
              <Text style={styles.closeText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // padding: 20,
    justifyContent: 'center',
    marginBottom: 5,
  },
  inputBox: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db', // light gray border
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  inputText: {
    color: Colors.black,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: 'rgb(88, 72,43)',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  closeButton: {
    marginVertical: 10,
  },
  closeText: {
    color: Colors.primary || '#007bff',
    fontSize: 16,
  },
});

export default DateInputTouchable;
