import { Tabs } from 'expo-router';
import { Image, type ColorValue, type ImageSourcePropType } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';

function tabIcon(source: ImageSourcePropType) {
  return function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return (
      <Image source={source} style={{ width: size, height: size, tintColor: color }} accessibilityIgnoresInvertColors />
    );
  };
}

export default function TabsLayout() {
  const { theme } = useUnistyles();
  const tabBar = theme.colors.components.tabBar;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tabBar.active,
        tabBarInactiveTintColor: tabBar.inactive,
        tabBarStyle: { backgroundColor: tabBar.background, borderTopColor: theme.colors.border.default },
        tabBarAllowFontScaling: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: tabIcon(require('@/assets/images/tabIcons/home.png')) }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'Settings', tabBarIcon: tabIcon(require('@/assets/images/tabIcons/explore.png')) }}
      />
    </Tabs>
  );
}
