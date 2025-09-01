// PaymentScreen.js
import { AntDesign, Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const PaymentScreen = () => {
  const navigation = useNavigation();
  const paymentDetails = [
    {
      receiptNo: '#98761',
      month: 'October',
      paymentDate: '10 Oct 20',
      payMode: '',
      totalAmount: '₹999',
      buttonLabelPay: 'PAY NOW',
    },
    {
      receiptNo: '#98431',
      month: 'September',
      paymentDate: '10 Sep 20',
      payMode: 'Cash on Counter',
      totalAmount: '₹999',
      buttonLabel: 'DOWNLOAD',
    },
    {
      receiptNo: '#98761',
      month: 'August',
      paymentDate: '10 Aug 20',
      payMode: 'Cash on Counter',
      totalAmount: '₹999',
      buttonLabel: 'DOWNLOAD',
    },
  ];
 
  return (
    <View style={styles.wrapper}>
    <StatusBar barStyle="light-content" />
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#7292CF', '#2855AE']}>       
      <View style={styles.header}>
            
            <Text style={styles.headerTitle}>Fees</Text>
            
          </View>
          <View  style={styles.backgroundcard}>
        {paymentDetails.map((details, index) => (
        
        <View key={index} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Receipt No.</Text>
            <Text style={styles.value}>{details.receiptNo}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Month</Text>
            <Text style={styles.value}>{details.month}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Payment Date</Text>
            <Text style={styles.value}>{details.paymentDate}</Text>
          </View>
          
          
          {details.payMode ? (
            <View style={styles.row}>
              <Text style={styles.label}>Pay Mode</Text>
              <Text style={styles.value}>{details.payMode}</Text>
            </View>
          ) : null}
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Total Amount</Text>
            <Text style={styles.value}>{details.totalAmount}</Text>
          </View>
          {details.buttonLabelPay ? (
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>{details.buttonLabelPay}</Text>
                <AntDesign name="arrowright" size={24} color="white" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>{details.buttonLabel}</Text>
                <Feather name="download" size={24} color="white" />
              </TouchableOpacity>
            )}
        </View>
      ))}
      </View>
      
      </LinearGradient>
      </ScrollView>
    
      </View>
    
  );
};
 
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    borderRadius:20,
  },
  container: {
    flex: 1,
    //paddingTop: 20,
   // borderRadius:20,
    //backgroundColor: '#f2f2f2',
    
  },
  gradient: {
    padding: 20,
    paddingBottom: 40,
    
  },
  card: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  backgroundcard:{
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height:"100%",
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 10,
  },
  header: {
    flexDirection: "row",    
    alignItems: "center",   
    paddingVertical: 10,
    paddingHorizontal: 20,
   
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: 'center',
    flex: 1,

  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  value: {
    fontSize: 16,
    color: '#000',
  },
  button: {
    marginTop: 20,
    paddingVertical: 15,
    backgroundColor: '#7292CF',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
});
 
export default PaymentScreen;

