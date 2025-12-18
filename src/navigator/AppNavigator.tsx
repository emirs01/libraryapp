import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import SplashScreen from "../screens/SplashScreen";
import LoginPage1 from "../screens/LoginPage1";
import LoginScreen2 from "../screens/LoginScreen2";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer >
      <Stack.Navigator 
      screenOptions={{ headerShown: false}}
      initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="LoginPage1" component={LoginPage1} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="LoginScreen2" component={LoginScreen2} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
