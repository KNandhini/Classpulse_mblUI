import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
const Details = () => {
  const [showFounderChairmanDetails, setShowFounderChairmanDetails] = useState(false);
  const [showFormerChairmanDetails, setShowFormerChairmanDetails] = useState(false);
  const [showDirectorDetails, setShowDirectorDetails] = useState(false);
  const [showPrincipalDetails, setShowPrincipalDetails] = useState(false);

  const formarchairman = require("../../assets/formarchairman.png");
  const foundarchairman = require("../../assets/foundarchairman.png");
  const director = require("../../assets/director.png");
  const principal = require("../../assets/principal.png");

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>History</Text>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Our History</Text>
      </View>
      <Text style={styles.paragraph}>
        The history of TPT dates back to post-independent India, which faced a dearth of qualified technical manpower 
        to cater to the needs of industrialization. As a result, the Central and State governments initiated the 
        establishment of technical education institutions across the country.
        </Text>
        <Text style={styles.paragraph}>
        <Text style={styles.boldText}>Thiagarajar Polytechnic College was established in 1958 </Text>by philanthropist Sri.Karumuttu Thiagarajar as a government-aided institution. It was 
        inaugurated by Sri.R.Venkataraman, the then Minister for Industries, Govt. of Madras, with three diploma 
        programmes in the presence of Central Minister for Education Hon’ble Dr.KL.Shrimali and Central Minister of 
        State for Education Hon’ble Shri Humayun Kabir. The institution was further nurtured by Sri.M.S.Chockalingam 
        and has become a successful leader in technical education.
      </Text>

      {/* Founder Chairman Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={foundarchairman} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Sri.Karumuttu Thiagarajar Chettiar</Text>
            <Text style={styles.title}>Founder Chairman</Text>
          </View>
          <TouchableOpacity onPress={() => setShowFounderChairmanDetails(!showFounderChairmanDetails)}>
            <Text style={styles.toggleIcon}>{showFounderChairmanDetails ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        </View>
        {showFounderChairmanDetails && (
          <Text style={styles.details}>
            <Text style={styles.boldText}>Kalaithanthai Karumuttu Thiagarajan Chettiar</Text> is a visionary leader, who took active part in fighting for the independence of our nation. He was fondly called as “The Textile King” as he established fourteen textile mills. His visit to Viswabharathi University founded by Rabindranath Tagore inspired him to establish nineteen educational institutions including Thiagarajar Polytechnic College, who proved to be a pioneer in transforming the lives of thousands of people through education. He was an ardent lover of architecture, music, and literature. 
          </Text>
        )}
      </View>

      {/* Former Chairman Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={formarchairman} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Sri.M.S.Chockalingam</Text>
            <Text style={styles.title}>Former Chairman</Text>
          </View>
          <TouchableOpacity onPress={() => setShowFormerChairmanDetails(!showFormerChairmanDetails)}>
            <Text style={styles.toggleIcon}>{showFormerChairmanDetails ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        </View>
        {showFormerChairmanDetails && (
          <Text style={styles.details}>
            The former Chairman of the institution <Text style={styles.boldText}>Thiru.M.S.Chockalingam </Text> converted the vision of the founder into reality and his foresight gave this polytechnic its present position. He was a textile wizard and philanthropist, who took technical education within the reach of common man. He rightly believed that the industrial and economic growth of the nation depends on technical education, which led to the establishment of Sona College of Technology during 1997. His enlightening guidance and everlasting vision still leads our journey to excellence in all fields.
          </Text>
        )}
      </View>

      {/* Director Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={director} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Dr. V. Karthikeyan</Text>
            <Text style={styles.title}>Director</Text>
          </View>
          <TouchableOpacity onPress={() => setShowDirectorDetails(!showDirectorDetails)}>
            <Text style={styles.toggleIcon}>{showDirectorDetails ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        </View>
        {showDirectorDetails && (
          <Text style={styles.details}>
            <Text style={styles.boldText}>Dr.V.Karthikeyan, Director,</Text> is an elite alumnus of Thiagarajar Polytechnic College and has served as Principal 
            for more than 16 years with over 40 years of experience. He holds a Bachelor's, Master's, and Ph.D. in Civil and 
            Environmental Engineering. He also completed the prestigious UKIERI Training on “Further Education Leadership Development Programme” 
            sponsored by AICTE, New Delhi, and holds the CMI Level 5 certification. Dr.V.Karthikeyan serves as the Chairman of the 
            Institution of Engineers (India), Tamil Nadu State Centre, and the Environmental Engineering Division Board (ENDB), Kolkata. 
            He has rendered many noteworthy services for the growth and development of IE(I), Salem Local Centre.
          </Text>
        )}
      </View>

      {/* Principal Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={principal} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Dr.A. Kanakaraj</Text>
            <Text style={styles.title}>Principal (i/c)</Text>
          </View>
          <TouchableOpacity onPress={() => setShowPrincipalDetails(!showPrincipalDetails)}>
            <Text style={styles.toggleIcon}>{showPrincipalDetails ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        </View>
        {showPrincipalDetails && (
          <Text style={styles.details}>
<Text style={styles.boldText}>Dr.A.Kanakaraj</Text> has assumed charges as the Principal incharge of Thiagarajar Polytechnic College since 18 Dec 2024. He obtained his Bachelor's degree in Mechanical Engineering, Master's degree in Product Design and Development and Ph.D., in Manufacturing. His experience spans over 20 years and is the Head of Mechanical Engineering Department.
His areas of specialization include Automobile Technology, Robotics, Industrial Engineering and Management, Fluid Mechanics and Fluid Power etc.           </Text>
        )}
      </View>
    </ScrollView>
  );
};

export default Details;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff', // Light background for contrast
  },
  headerContainer: {
    backgroundColor: '#3b5998',  // Attractive header background
    paddingVertical: 8,          // Adjust top and bottom padding
    paddingHorizontal: 10,       // Reduced left and right padding
    borderRadius: 5,             // Reduced border radius for sharper corners
    marginBottom: 10,
    marginTop: 20,               // Reduced space below the header
  },
  
  header: {
    fontSize: 20,                // Reduced font size for the header
    fontWeight: 'bold',
    textAlign: 'center',         // Keep it centered
    color: '#fff',               // White color for better contrast
  },
  
  paragraph: {
    fontSize: 18,
    marginBottom: 20,
    lineHeight: 24,
    textAlign: 'left',       
    paddingHorizontal: 20,     
    },
   /* paragraph: {
      fontSize: 18,  // Set font size to 18 for consistency
      marginBottom: 10,
      lineHeight: 24,
      textAlign: 'justify', 
      paddingHorizontal: 10,
      color: '#333',
    },*/
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#3b5998',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3b5998',
  },
  title: {
    fontSize: 16,
    color: '#777',
  },
  toggleIcon: {
    fontSize: 24,
  },
  details: {
    marginTop: 15,
    fontSize: 18,
    lineHeight: 22,
    textAlign:'justify',
    color: '#555',
  },
  boldText: {
    fontWeight: 'bold',
  },
});