import {View, Text, FlatList, StyleSheet} from 'react-native';
import {Colors} from '../../utils/colors';
import moment from 'moment';

type orderTrackingType = {
  id: number;
  order_status: string;
  created_date: string;
};
type prop = {orderTracking: orderTrackingType[]};
const OrderTrackIndicator = ({orderTracking}: prop) => {
  return (
    <FlatList
      data={orderTracking}
      horizontal={false}
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
      keyExtractor={item => item.id.toString()}
      renderItem={({item}) => (
        <View style={styles.itemContainer}>
          <Text style={styles.statusText}>Status: {item.order_status}</Text>
          <Text style={styles.dateText}>
            Date:
            {moment(item?.created_date).format('llll')}
          </Text>
        </View>
      )}
    />
  );
};

export default OrderTrackIndicator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  itemContainer: {
    padding: 15,
    backgroundColor: Colors.lightGreen,
    marginBottom: 10,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 16,
    color: Colors.black,
  },
  dateText: {
    fontSize: 14,
    color: '#666',
  },
});
