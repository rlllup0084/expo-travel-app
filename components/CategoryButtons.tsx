import Colors from '@/constants/Colors';
import destinationCategories from '@/data/categories';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type CategoryButtonsProps = {
  onCategoryChange?: (category: string) => void;
};

const CategoryButtons = ({ onCategoryChange }: CategoryButtonsProps) => {
  const scrollRef = useRef<ScrollView>(null);
  const itemRef = useRef<TouchableOpacity[] | null[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleSelectCategory = (index: number) => {
    const selectedItem = itemRef.current[index];

    setActiveIndex(index);

    selectedItem?.measure((x:any) => {
      scrollRef.current?.scrollTo({
        x: x, // Adjust offset as needed
        animated: true,
      });
    });

    onCategoryChange && onCategoryChange(destinationCategories[index].title);
  };

  return (
    <View>
      <Text style={styles.title}>Categories</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10, marginBottom: 10 }}
      >
        {destinationCategories.map((item, index) => (
          <TouchableOpacity
            key={index}
            ref={(el) => (itemRef.current[index] = el)}
            onPress={() => handleSelectCategory(index)}
            style={
              activeIndex === index
                ? styles.categoryButtonActive
                : styles.categoryButton
            }
          >
            <MaterialCommunityIcons
              name={item.iconName as any}
              size={20}
              color={activeIndex === index ? Colors.white : Colors.black}
            />
            <Text
              style={
                activeIndex === index
                  ? styles.categoryButtonTextActive
                  : styles.categoryButtonText
              }
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoryButtons;

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.black,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    gap: 5,

    // Shadow for iOS
    shadowColor: '#333',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,

    // Elevation for Android
    elevation: 4,
  },
  categoryButtonActive: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    gap: 5,

    // Shadow for iOS
    shadowColor: '#333',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,

    // Elevation for Android
    elevation: 4,
  },
  categoryButtonText: {
    color: Colors.black,
  },
  categoryButtonTextActive: {
    color: Colors.white,
  },
});
