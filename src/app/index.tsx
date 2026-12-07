import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      }}
      style={styles.background}
      imageStyle={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.heading}>
            <Text style={styles.appName}>FLATS.</Text>
            <Text style={styles.tagline}>
              Find a place that feels like home.
            </Text>
          </View>

          <View style={styles.buttons}>
            <Pressable style={styles.signUpButton}>
              <Text style={styles.signUpText}>Sign up</Text>
            </Pressable>

            <Pressable style={styles.loginButton}>
              <Text style={styles.loginText}>Log in</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#000000",
  },
  backgroundImage: {
    opacity: 0.5,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 28,
    paddingVertical: 30,
  },
  heading: {
    marginTop: 90,
  },
  appName: {
    color: "#FFFFFF",
    fontSize: 48, 
    fontWeight: "bold",
    letterSpacing: 3,
  },
  tagline: {
    color: "#FFFFFF",
    fontSize: 16,
    marginTop: 10,
  },
  buttons: {
    gap: 14,
  },
  signUpButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 17,
    borderRadius: 8,
    alignItems: "center",
  },
  signUpText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "600",
  },
  loginButton: {
    borderWidth: 1,
    borderColor: "#FFFFFF",
    paddingVertical: 17,
    borderRadius: 8,
    alignItems: "center",
  },
  loginText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
