import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

import bodySystemsImg from '../../assets/library/playlist/lungs.png';
import medicalConditionsImg from '../../assets/library/playlist/exam.png';
import diagnosticsImg from '../../assets/library/playlist/search.png';

const HealthCastScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.subtitle}>Doctor's approved audio episodes</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Search for symptoms or conditions..."
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.filterRow}>
        <FilterTag label="Category" name="apps-outline" />
        <FilterTag label="Symptoms" name="pulse-outline" />
        <FilterTag label="Duration" name="time-outline" />
      </View>

      <PlaylistSection
        title="Body Systems"
        episodes="12 Episodes"
        updated="Updated 3 Jun"
        items={['How your heart works', 'Breathing and the lungs', '+10 more']}
        image={bodySystemsImg}
      />

      <PlaylistSection
        title="Medical Conditions"
        episodes="27 Episodes"
        updated="Updated 6 Jun"
        items={['Managing high blood pressure', 'Understanding depression', '+10 more']}
        image={medicalConditionsImg}
      />

      <PlaylistSection
        title="Diagnostics"
        episodes="12 Episodes"
        updated="Updated 29 May"
        items={['Understanding your ECG results', 'What an MRI can tell you', '+10 more']}
        image={diagnosticsImg}
      />
    </ScrollView>
  );
};

export default HealthCastScreen;

const FilterTag = ({ label, name }) => (
  <TouchableOpacity style={styles.filterTag}>
    <Ionicons name={name} size={16} color="#007BFF" />
    <Text style={styles.filterText}>{label}</Text>
  </TouchableOpacity>
);

const PlaylistSection = ({ title, episodes, updated, items, image }) => (
  <View style={styles.sectionContainer}>
    <View style={styles.sectionHeader}>
      <Image source={image} style={styles.sectionImage} />
      <View style={styles.sectionTextBlock}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.metaText}>{episodes} | {updated}</Text>
        {items.map((item, index) => (
          <Text key={index} style={styles.episodeText}>{item}</Text>
        ))}
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: '#333',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  filterTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f0ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 12,
    color: '#007BFF',
    marginLeft: 6,
  },
  sectionHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 8,
},
sectionImage: {
  width: 50,
  height: 50,
  resizeMode: 'contain',
  marginRight: 12,
},
sectionTextBlock: {
  flex: 1,
  justifyContent: 'center',
},
  sectionContainer: {
    marginBottom: 24,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  episodeText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },
});