import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

import bodyIcon from '../../assets/home/category/body.png';
import symptomsIcon from '../../assets/home/category/symptoms.png';
import treatmentIcon from '../../assets/home/category/treatment.png';

import chronicPainImg from '../../assets/home/playlist/books.png';
import mindfulnessImg from '../../assets/home/playlist/peace.png';
import heartBasicsImg from '../../assets/home/playlist/heart.png';

const { width } = Dimensions.get('window');

const HomeMain = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Search for symptoms or conditions..."
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.filterRow}>
        <FilterTag color="#FFD700" label="Asthma" />
        <FilterTag color="#32CD32" label="Chest Pain" />
        <FilterTag color="#DAA520" label="Heart Disease" />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Browse by category</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catalogRow}>
        <CategoryCard icon={bodyIcon} label="Body" />
        <CategoryCard icon={symptomsIcon} label="Symptoms" />
        <CategoryCard icon={treatmentIcon} label="Treatment" />
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Doctor-curated playlists</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <PlaylistCard title="Chronic Pain" subtitle="8 episodes" icon={chronicPainImg} />
      <PlaylistCard title="Mindfulness for Sleep" subtitle="6 episodes" icon={mindfulnessImg} />
      <PlaylistCard title="Healthy Heart Basics" subtitle="12 episodes" icon={heartBasicsImg} />
    </ScrollView>
  );
};

export default HomeMain;

const FilterTag = ({ color, label }) => (
  <View style={styles.filterTag}>
    <View style={[styles.dot, { backgroundColor: color }]} />
    <Text style={styles.filterText}>{label}</Text>
  </View>
);

const CategoryCard = ({ icon, label }) => (
  <View style={styles.categoryCard}>
    <Image source={icon} style={styles.categoryImage} />
    <Text style={styles.categoryText}>{label}</Text>
  </View>
);

const PlaylistCard = ({ title, subtitle, icon }) => (
  <View style={styles.playlistCard}>
    <Image source={icon} style={styles.playlistImage} />
    <View style={styles.playlistInfo}>
      <Text style={styles.playlistTitle}>{title}</Text>
      <Text style={styles.playlistSubtitle}>{subtitle}</Text>
    </View>
    <TouchableOpacity>
      <Ionicons name="chevron-forward" size={18} color="#007BFF" />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: width * 0.05,
    paddingTop: 20,
    borderRadius: 20,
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
    backgroundColor: '#f6f6f6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  filterText: {
    fontSize: 12,
    color: '#333',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  seeAll: {
    fontSize: 12,
    color: '#007BFF',
  },
  catalogRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  categoryCard: {
    width: width * 0.25,
    alignItems: 'center',
    marginRight: 16,
  },
  categoryImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 12,
    color: '#333',
  },
  playlistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  playlistImage: {
    width: width * 0.18,
    height: width * 0.18,
    borderRadius: 10,
    marginRight: 10,
    resizeMode: 'cover',
  },
  playlistInfo: {
    flex: 1,
    minWidth: width * 0.4,
    maxWidth: width * 0.6,
  },
  playlistTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  playlistSubtitle: {
    fontSize: 11,
    color: '#666',
  },
});