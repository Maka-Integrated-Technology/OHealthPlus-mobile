import { CartProvider } from "@/features/pharmacy/context/CartContext";
import { Stack } from "expo-router";

export default function PharmacyLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "white" },
        }}
      />
    </CartProvider>
  );
}
