import Colors from "@/constants/Colors";
import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: {
        backgroundColor: Colors.background,
        borderTopWidth: 0, // For iOS
        elevation: 0,      // For Android
        shadowOpacity: 0,  // For iOS shadow
        shadowColor: 'transparent', // Ensure shadow color is transparent
        paddingTop: 7,
        height: 60,
      },
      tabBarShowLabel: false,
      tabBarActiveTintColor: Colors.black,
      tabBarInactiveTintColor: "#999",
     }}>
        <Tabs.Screen
          name="index"
          options={{ 
            tabBarIcon: ({ color }) => <Ionicons size={28} name="compass" color={color} />
           }}
        />
        <Tabs.Screen
          name="category"
          options={{ 
            tabBarIcon: ({ color }) => <MaterialIcons size={28} name="space-dashboard" color={color} />
           }}
        />
        <Tabs.Screen
          name="search"
          options={{ 
            tabBarIcon: () =>
              <View style={{ 
                backgroundColor: Colors.primary,
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: 10,
                height: 40,
                width: 50,
              }}>
                <Ionicons size={28} name="search-outline" color={Colors.white} />
              </View> 
           }}
        />
        <Tabs.Screen
          name="bookmark"
          options={{ 
            tabBarIcon: ({ color }) => <Ionicons size={28} name="bookmark" color={color} />
           }}
        />
        <Tabs.Screen
          name="profile"
            options={{
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} />
           }}
        />
    </Tabs>
  );
}