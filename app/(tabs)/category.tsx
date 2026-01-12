import Colors from "@/constants/Colors";
import { StyleSheet, Text, View } from "react-native";

export default function Category() {
  return (
    <View
      style={ styles.container }
    >
      <Text>Edit app/category.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
});
