import CategoryButtons from '@/components/CategoryButtons';
import GroupListing from '@/components/GroupListing';
import Listings from '@/components/Listings';
import Colors from '@/constants/Colors';
import listingsData from '@/data/destinations.json';
import groupData from '@/data/groups.json';
import { Ionicons } from '@expo/vector-icons';
import { useHeaderHeight } from '@react-navigation/elements';
import { Stack } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Index() {
  const headerHeight = useHeaderHeight();
  const [category, setCategory] = useState('All');

  const onCategoryChange = (category: string) => {
    console.log('Selected Category:', category);
    setCategory(category);
  };

  const HeaderLeftButton = () => (
    <TouchableOpacity onPress={() => {}} style={{ marginLeft: 20 }}>
      <Image
        source={{ uri: 'https://xsgames.co/randomusers/avatar.php?g=female' }}
        style={{ width: 40, height: 40, borderRadius: 10 }}
      />
    </TouchableOpacity>
  );

  const HeaderRightButton = () => (
    <TouchableOpacity
      onPress={() => {}}
      style={{
        marginRight: 20,
        backgroundColor: Colors.white,
        padding: 10,
        borderRadius: 10,

        // iOS Shadow
        shadowColor: '#171717',
        shadowOffset: { width: 2, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 3,

        // Android Shadow (elevation)
        elevation: 5, // Use elevation for Android
      }}
    >
      <Ionicons size={20} name='notifications' color={Colors.black} />
    </TouchableOpacity>
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: '',
          headerTransparent: true,
          headerLeft: () => <HeaderLeftButton />,
          headerRight: () => <HeaderRightButton />,
        }}
      />
      <View style={[styles.container, { paddingTop: headerHeight }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.headingText}>Explore the Beautiful World!</Text>

          <View style={styles.sectionWrapper}>
            <View style={styles.searchBar}>
              <Ionicons name='search' size={18} />
              <TextInput placeholder='Search...' />
            </View>
            <TouchableOpacity onPress={() => {}} style={styles.filterButton}>
              <Ionicons name='options' size={28} color={Colors.white} />
            </TouchableOpacity>
          </View>

          <CategoryButtons onCategoryChange={onCategoryChange} />

          <Listings listings={listingsData} category={category} />

          <GroupListing listings={groupData} />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: Colors.background,
  },
  headingText: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.black,
    marginTop: 10,
  },
  sectionWrapper: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
    gap: 10,
  },
  filterButton: {
    backgroundColor: Colors.primary,
    marginLeft: 10,
    padding: 10,
    borderRadius: 10,
  },
});
