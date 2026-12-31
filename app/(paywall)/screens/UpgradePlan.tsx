import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import { FormInputField } from "@/components/forms";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import {
  CardPaymentFormValues,
  cardPaymentSchema,
} from "@/features/labs/validationSchema";
import {
  cycleLabels,
  longPrice,
  plans,
  type BillingCycle,
  type PlanId,
} from "@/features/subscription/constants/plans";
import { toFormikValidate } from "@/utils/formikZod";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Formik } from "formik";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

const initialValues: CardPaymentFormValues = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
};

const NEXT_BILLING: Record<BillingCycle, string> = {
  monthly: "June 11, 2026",
  quarterly: "August 11, 2026",
  annual: "May 11, 2027",
};

export default function UpgradePlan() {
  const router = useAppRouter();
  const params = useLocalSearchParams<{
    plan?: PlanId;
    cycle?: BillingCycle;
  }>();
  const plan = plans.find((p) => p.id === params.plan) ?? plans[0];
  const cycle: BillingCycle = params.cycle ?? "monthly";
  const total = plan.prices[cycle];

  return (
    <Screen>
      {/* <GreetingHeader /> */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.titleRow}>
            <BackButton style={{ marginBottom: 0 }} />
            <Text weight="semibold" style={styles.title}>
              Subscribe to {plan.name}
            </Text>
          </View>

          <View style={[styles.card, { gap: 16, alignItems: "stretch" }]}>
            <Text weight="semibold" style={styles.cardTitle}>
              Plan Summary
            </Text>
            <Row label="Plan" value={plan.name} />
            <Row label="Billing Cycle" value={cycleLabels[cycle]} />
            <View style={{ gap: 8 }}>
              {plan.features.map((f) => (
                <View key={f} style={styles.feature}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={20}
                    color="#155EEF"
                  />
                  <Text weight="regular" style={styles.featureText}>
                    {f}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.totalRow}>
              <Text weight="medium" style={styles.totalLabel}>
                Total Cost
              </Text>
              <Text weight="semibold" style={styles.totalValue}>
                {longPrice(total)}
              </Text>
            </View>
            <Text weight="regular" style={styles.muted}>
              Next billing date: {NEXT_BILLING[cycle]}
            </Text>
          </View>

          <Formik
            initialValues={initialValues}
            validate={toFormikValidate(cardPaymentSchema)}
            onSubmit={() =>
              router.toPaymentSuccess({ plan: plan.id, amount: String(total) })
            }
          >
            {({ handleSubmit }) => (
              <>
                <View style={styles.card}>
                  <Text
                    weight="semibold"
                    style={[
                      styles.cardTitle,
                      { color: "#111927", textAlign: "center" },
                    ]}
                  >
                    Payment Information
                  </Text>
                  <View style={{ gap: 12 }}>
                    <FormInputField
                      name="cardholderName"
                      label="Cardholder Name"
                      placeholder="Alice Bob"
                    />
                    <FormInputField
                      name="cardNumber"
                      label="Card Number"
                      placeholder="1234 5678 9012 3456"
                      keyboardType="number-pad"
                    />
                    <View style={{ flexDirection: "row", gap: 12 }}>
                      <View style={{ flex: 1 }}>
                        <FormInputField
                          name="expiryDate"
                          label="Expiry Date"
                          placeholder="MM/YY"
                          keyboardType="number-pad"
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <FormInputField
                          name="cvv"
                          label="CVV"
                          placeholder="123"
                          keyboardType="number-pad"
                          secureTextEntry
                        />
                      </View>
                    </View>
                  </View>
                </View>

                <View
                  style={[
                    styles.notice,
                    {
                      backgroundColor: "rgba(209,250,223,0.5)",
                      borderColor: "#32D583",
                    },
                  ]}
                >
                  <View style={styles.noticeHead}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#039855"
                    />
                    <Text weight="medium" style={styles.noticeTitle}>
                      Secure Payment
                    </Text>
                  </View>
                  <Text weight="regular" style={styles.noticeText}>
                    Your payment information is encrypted and secure. We never
                    store your full card details.
                  </Text>
                </View>

                <View
                  style={[
                    styles.notice,
                    { backgroundColor: "#EFF4FF", borderColor: "#155EEF" },
                  ]}
                >
                  <View style={styles.noticeHead}>
                    <Ionicons
                      name="information-circle-outline"
                      size={20}
                      color="#155EEF"
                    />
                    <Text weight="medium" style={styles.noticeTitle}>
                      Cancellation Policy
                    </Text>
                  </View>
                  <Text weight="regular" style={styles.noticeText}>
                    You can cancel your subscription anytime. No questions
                    asked. Your coverage will remain active until the end of
                    your current billing period.
                  </Text>
                </View>

                <Button onPress={() => handleSubmit()} style={styles.subscribe}>
                  {`Subscribe Now - ${longPrice(total)}`}
                </Button>
              </>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text weight="regular" style={styles.rowLabel}>
        {label}
      </Text>
      <Text weight="medium" style={styles.rowValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 24, paddingBottom: 40 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  card: {
    borderWidth: 1,
    borderColor: "#D2D6DB",
    borderRadius: 16,
    padding: 14,
    gap: 24,
  },
  cardTitle: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  rowLabel: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  rowValue: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  feature: { flexDirection: "row", alignItems: "center", gap: 8 },
  featureText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#155EEF",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#155EEF",
  },
  totalValue: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#155EEF",
  },
  muted: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  notice: { borderWidth: 1, borderRadius: 16, padding: 14, gap: 8 },
  noticeHead: { flexDirection: "row", alignItems: "center", gap: 8 },
  noticeTitle: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  noticeText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#155EEF",
  },
  subscribe: { height: 52, borderRadius: 16, backgroundColor: "#155EEF" },
});
