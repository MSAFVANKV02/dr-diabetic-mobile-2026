import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="(stack)/add-users"
        options={{
          headerShown: true,
          title: "Add Users",
        }}
      />

      <Stack.Screen
        name="(stack)/parts/view-part"
        options={{
          headerShown: false,
          title: "Parts Inventory",
        }}
      />

      <Stack.Screen
        name="(stack)/parts/add-part"
        options={{
          headerShown: false,
          title: "Add Part",
        }}
      /> */}
    </Stack>
  );
}
