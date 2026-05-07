import { OrderProvider } from "@/context/OrderContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <OrderProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </OrderProvider>
  );
}
