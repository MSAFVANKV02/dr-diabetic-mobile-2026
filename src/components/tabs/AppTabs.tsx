import { Tabs } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import icons from "@/constants/icons";

const TabIcon = ({
  focused,
  icon,
  title,
}: {
  focused: boolean;
  icon: ImageSourcePropType;
  title: string;
}) => {
  const { width } = useWindowDimensions();
  const iconSize = width >= 640 ? 18 : 24;

  return (
    <View className="min-w-[90px] mt-5 items-center justify-center pt-2">
      <Image
        source={icon}
        tintColor={focused ? "#0D9488" : "#666876"}
        resizeMode="contain"
        style={{ width: iconSize, height: iconSize }}
      />
      <Text
        numberOfLines={1}
        className={`${
          focused
            ? "text-primary font-rubik-medium font-semibold"
            : "text-slate-500 font-rubik"
        } text-xs text-center mt-1`}
      >
        {title}
      </Text>
    </View>
  );
};

const AppTabs = () => {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "white",
          // position: "absolute",
          borderTopColor: "#0061FF1A",
          borderTopWidth: 1,
          minHeight: 70,
        },
        // header: () => <CustomHeader title={route.name.toUpperCase()} />,
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          // headerShown: true,
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="gluco-meter"
        options={{
          title: "Gluco Meter",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.info} title="Gluco Meter" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} title="Profile" />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
};

export default AppTabs;
