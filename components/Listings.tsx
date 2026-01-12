import Colors from '@/constants/Colors';
import { ListingType } from '@/types/listingTypes';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    FlatList,
    Image,
    ListRenderItem,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type ListingsProps = {
  listings: any[];
  category: string;
};

const Listings = ({ listings, category }: ListingsProps) => {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("Listings category updated:", category);
        setLoading(true);

        // Simulate data fetching or filtering based on category
        const timeoutId = setTimeout(() => {
            setLoading(false);
        }, 200); // Simulate a 500ms loading time

        return () => clearTimeout(timeoutId);
    }, [category]);

  const renderItems: ListRenderItem<ListingType> = ({ item }) => {
    return (
      <Link href={`./listing/${item.id}`} asChild>
        <TouchableOpacity>
          <View style={styles.listingItem}>
            <Image
              source={{ uri: item.image }}
              style={styles.listingItemImage}
            />
            <View style={styles.bookmark}>
              <Ionicons
                name='bookmark-outline'
                size={20}
                color={Colors.white}
              />
            </View>
            <Text
              style={styles.listingItemName}
              numberOfLines={1}
              ellipsizeMode='tail'
            >
              {item.name}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  marginBottom: 5,
                }}
              >
                <FontAwesome5
                  name='map-marker-alt'
                  size={18}
                  color={Colors.primary}
                />
                <Text style={styles.listingItemLocationText}>
                  {item.location}
                </Text>
              </View>
              <Text style={styles.listingItemPrice}>${item.price}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Link>
    );
  };

  return (
    <View>
      <FlatList
        data={loading ? [] : listings}
        renderItem={renderItems}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default Listings;

const styles = StyleSheet.create({
  listingItem: {
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
    width: 220,
  },
  listingItemImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 30,
  },
  bookmark: {
    position: 'absolute',
    top: 185,
    right: 30,
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  listingItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 10,
  },
  listingItemLocationText: {
    fontSize: 12,
  },
  listingItemPrice: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
});
