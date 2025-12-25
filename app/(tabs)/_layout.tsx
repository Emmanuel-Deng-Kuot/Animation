import { Tabs } from "expo-router";
import { Image } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs>
        <Tabs.Screen 
          name="index" 
          options={{ 
            title: "Home",
            tabBarIcon: ({ focused, color, size }) => (
              <Image 
                source={require("@/assets/images/home.png")} 
                style={{ width: size, height: size, tintColor: color }}
              />
            ),
          }} 
        />
        <Tabs.Screen 
          name="orders" 
          options={{ 
            title: "Orders",
            tabBarIcon: ({ focused, color, size }) => (
              <Image 
                source={require("@/assets/images/shopping-cart.png")} 
                style={{ width: size, height: size, tintColor: color }}
              />
            ),
          }} 
        />
        <Tabs.Screen 
          name="settings" 
          options={{ 
            title: "settings",
            tabBarIcon: ({ focused, color, size }) => (
              <Image 
                source={require("@/assets/images/settings.png")} 
                style={{ width: size, height: size, tintColor: color }}
              />
            ),
          }} 
        />
    </Tabs>
  )
}
