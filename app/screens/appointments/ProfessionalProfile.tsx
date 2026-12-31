import Avatar, { AvatarFallback } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import verification_icon from "@/features/appointments/assets/icons/verification_icon.png";
import {
  useProfessional,
  useProfessionalReviews,
} from "@/features/appointments/hooks/useAppointments";
import type { AvailabilitySlot } from "@/features/appointments/types";
import {
  formatBookingTime,
  getSupportedConsultationTypes,
} from "@/features/appointments/utils/formatters";
import { getNameInitials } from "@/utils/avatar";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable as RNPressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Tab = "Availability" | "About" | "Review";
type ConsultType = "chat" | "video";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
// MOCK: the API has no expertise tags; chip colours are from Figma.
const EXPERTISE = [
  { label: "General Medicine", bg: "#FDEAD7" },
  { label: "Preventive Care", bg: "rgba(209,250,223,0.4)" },
  { label: "Chronic Conditions", bg: "rgba(254,228,226,0.4)" },
  { label: "Family Health", bg: "#B2CCFF" },
];

const timeRange = (s: AvailabilitySlot) =>
  `${formatBookingTime(s.start_time.slice(0, 5))} - ${formatBookingTime(s.end_time.slice(0, 5))}`;

/**
 * Figma "Make an Appointment": one screen with Availability | About | Review
 * tabs (replaces the old profile + select-date-time pair). Slots, profile and
 * reviews still come from the real API.
 */
export default function ProfessionalProfile() {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const { professionalId } = useLocalSearchParams<{
    professionalId?: string;
  }>();
  const {
    data: professional,
    isLoading,
    isError,
    refetch,
  } = useProfessional(professionalId ?? "");
  const {
    data: reviews,
    isLoading: reviewsLoading,
    isError: reviewsError,
    refetch: refetchReviews,
  } = useProfessionalReviews(professionalId ?? "");

  const [tab, setTab] = useState<Tab>("Availability");
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<AvailabilitySlot | null>(null);
  const [type, setType] = useState<ConsultType | null>(null);

  const dates = useMemo(
    () =>
      (professional?.availabilities ?? [])
        .filter((g) => g.slots.some((s) => s.is_available))
        .slice(0, 7),
    [professional],
  );

  // Derive every selection from current data so a refetch can't leave a
  // removed date, taken slot or unsupported type selected.
  const activeDate =
    dates.find((g) => g.date === date)?.date ?? dates[0]?.date ?? null;
  const slots = dates.find((g) => g.date === activeDate)?.slots ?? [];
  const activeSlot =
    slots.find((s) => s.id === slot?.id && s.is_available) ?? null;
  const supported = professional
    ? getSupportedConsultationTypes(professional.consultation_type)
    : [];
  const activeType =
    supported.length === 1
      ? supported[0]
      : (supported.find((t) => t === type) ?? null);

  // Nurses pick their date and time on the nurse schedule screen.
  const isNurse = !!professional?.speciality?.toLowerCase().includes("nurse");
  const ready = isNurse || !!(activeDate && activeSlot && activeType);

  const book = () => {
    if (!professional) return;
    if (isNurse) {
      router.toNurseSchedule({ professionalId: professional.id });
      return;
    }
    if (!activeDate || !activeSlot || !activeType) return;
    router.toConfirmAppointment({
      professionalId: professional.id,
      consultationType: activeType,
      bookingDate: activeDate,
      bookingTime: activeSlot.start_time.slice(0, 5),
      slotId: activeSlot.id,
    });
  };

  const header = (
    <View style={styles.header}>
      <BackButton style={{ marginBottom: 0 }} />
      <Text weight="semibold" style={styles.headerTitle}>
        Make an Appointment
      </Text>
    </View>
  );

  // The id check comes first: a disabled query may still report isLoading.
  if (professionalId && isLoading) {
    return (
      <Screen>
        {header}
        <View style={styles.center}>
          <ActivityIndicator color={Colors.primary} />
        </View>
      </Screen>
    );
  }
  if (!professionalId || isError || !professional) {
    return (
      <Screen>
        {header}
        <View style={styles.center}>
          <Text weight="regular" style={{ color: Colors.neutral }}>
            Failed to load professional.
          </Text>
          {!!professionalId && (
            <Text
              weight="medium"
              style={{ color: Colors.primary }}
              accessibilityRole="button"
              onPress={() => refetch()}
            >
              Tap to retry
            </Text>
          )}
        </View>
      </Screen>
    );
  }

  const monthLabel = activeDate
    ? `${MONTHS[new Date(activeDate + "T00:00:00").getMonth()]} ${new Date(activeDate + "T00:00:00").getFullYear()}`
    : "";

  const rating =
    professional.rating != null && professional.total_reviews > 0
      ? Number(professional.rating).toFixed(1)
      : "New";

  return (
    <Screen>
      {header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.profile}>
          <View>
            <Avatar
              imageUrl={professional.image}
              size="5xl"
              rounded="lg"
              accessibilityLabel={professional.name}
            >
              <AvatarFallback size="5xl" rounded="lg">
                {getNameInitials(professional.name)}
              </AvatarFallback>
            </Avatar>
            <View style={styles.badge}>
              <Image
                source={verification_icon}
                style={{ width: 20, height: 20 }}
              />
            </View>
          </View>
          <View style={{ flex: 1, gap: 8 }}>
            {professional.is_available && (
              <View style={styles.today}>
                <Ionicons name="time-outline" size={14} color="#53B1FD" />
                <Text weight="medium" style={styles.todayText}>
                  Available today
                </Text>
              </View>
            )}
            <Text weight="semibold" style={styles.name} numberOfLines={1}>
              {professional.name}
            </Text>
            <Text weight="regular" style={styles.meta}>
              {professional.speciality}
            </Text>
            <Text weight="regular" style={styles.meta}>
              {professional.years_of_experience}+ years experience
            </Text>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <View style={styles.rating}>
                <Ionicons name="star" size={14} color="#FDB022" />
                <Text weight="medium" style={styles.ratingText}>
                  {rating}
                </Text>
              </View>
              <Text weight="regular" style={styles.reviews}>
                ({professional.total_reviews ?? 0} reviews)
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.tabs}>
          {(["Availability", "About", "Review"] as Tab[]).map((t) => (
            <RNPressable
              key={t}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === t }}
              onPress={() => setTab(t)}
              style={[styles.tab, tab === t && styles.tabActive]}
            >
              <Text weight="medium" style={styles.tabText}>
                {t}
              </Text>
            </RNPressable>
          ))}
        </View>

        {tab === "Availability" && (
          <View style={{ gap: 16 }}>
            {isNurse ? (
              <Text weight="regular" style={styles.empty}>
                Tap Book Appointment to choose your schedule.
              </Text>
            ) : dates.length === 0 ? (
              <Text weight="regular" style={styles.empty}>
                No availability right now.
              </Text>
            ) : (
              <>
                <View style={styles.card}>
                  <View style={styles.cardHead}>
                    <Text weight="semibold" style={styles.cardTitle}>
                      Date
                    </Text>
                    <Text weight="medium" style={styles.month}>
                      {monthLabel}
                    </Text>
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ gap: 8 }}
                  >
                    {dates.map((g) => {
                      const d = new Date(g.date + "T00:00:00");
                      const active = g.date === activeDate;
                      return (
                        <RNPressable
                          key={g.date}
                          accessibilityRole="button"
                          accessibilityLabel={d.toDateString()}
                          accessibilityState={{ selected: active }}
                          onPress={() => {
                            setDate(g.date);
                            setSlot(null);
                          }}
                          style={{ width: 44, alignItems: "center", gap: 8 }}
                        >
                          <Text weight="medium" style={styles.dayLabel}>
                            {DAYS[d.getDay()]}
                          </Text>
                          <View
                            style={[
                              styles.dayCircle,
                              active && { backgroundColor: "#155EEF" },
                            ]}
                          >
                            <Text
                              weight="regular"
                              style={[
                                styles.dayNum,
                                active && { color: "white" },
                              ]}
                            >
                              {d.getDate()}
                            </Text>
                          </View>
                        </RNPressable>
                      );
                    })}
                  </ScrollView>
                </View>

                <View style={styles.card}>
                  <Text weight="semibold" style={styles.cardTitle}>
                    Availability
                  </Text>
                  <View style={styles.pills}>
                    {slots.map((s) => {
                      const active = activeSlot?.id === s.id;
                      return (
                        <RNPressable
                          key={s.id}
                          accessibilityRole="button"
                          accessibilityState={{
                            selected: active,
                            disabled: !s.is_available,
                          }}
                          disabled={!s.is_available}
                          onPress={() => setSlot(s)}
                          style={[
                            styles.pill,
                            active && styles.pillActive,
                            !s.is_available && { opacity: 0.4 },
                          ]}
                        >
                          <Text
                            weight="medium"
                            style={[
                              styles.pillText,
                              active && { color: "white" },
                            ]}
                          >
                            {timeRange(s)}
                          </Text>
                        </RNPressable>
                      );
                    })}
                  </View>
                </View>

                <Text weight="semibold" style={styles.cardTitle}>
                  Choose Consultation Type
                </Text>
                <View style={{ flexDirection: "row", gap: 15 }}>
                  {supported.map((t) => {
                    const active = activeType === t;
                    return (
                      <RNPressable
                        key={t}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        onPress={() => setType(t)}
                        style={[styles.type, active && styles.typeActive]}
                      >
                        <Ionicons
                          name={t === "chat" ? "chatbubble" : "videocam"}
                          size={24}
                          color={t === "chat" ? "#155EEF" : "#F79009"}
                        />
                        <Text weight="medium" style={styles.typeText}>
                          {t === "chat" ? "Chat" : "Video"}
                        </Text>
                      </RNPressable>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        )}

        {tab === "About" && (
          <View style={{ gap: 16 }}>
            <View style={styles.card}>
              <Text weight="semibold" style={styles.cardTitle}>
                About
              </Text>
              <Text weight="regular" style={styles.body}>
                {professional.about || "No description available."}
              </Text>
            </View>
            <View style={styles.card}>
              <Text weight="semibold" style={styles.cardTitle}>
                Expertise
              </Text>
              <View style={styles.pills}>
                {EXPERTISE.map((e) => (
                  <View
                    key={e.label}
                    style={[styles.chip, { backgroundColor: e.bg }]}
                  >
                    <Text weight="regular" style={styles.chipText}>
                      {e.label}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {tab === "Review" && (
          <View style={{ gap: 12 }}>
            {reviewsLoading ? (
              <ActivityIndicator color={Colors.primary} />
            ) : reviewsError ? (
              <Text
                weight="regular"
                style={styles.empty}
                accessibilityRole="button"
                onPress={() => refetchReviews()}
              >
                Failed to load reviews. Tap to retry.
              </Text>
            ) : (reviews ?? []).length === 0 ? (
              <Text weight="regular" style={styles.empty}>
                No reviews yet.
              </Text>
            ) : (
              (reviews ?? []).map((r) => (
                <View key={r.id} style={styles.review}>
                  <View style={styles.reviewTop}>
                    <View style={styles.reviewAvatar}>
                      <Ionicons name="person" size={20} color="#9DA4AE" />
                    </View>
                    <View style={{ flex: 1, gap: 6 }}>
                      <Text weight="medium" style={styles.reviewer}>
                        Patient
                      </Text>
                      <View style={{ flexDirection: "row", gap: 2 }}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Ionicons
                            key={n}
                            name={n <= r.rating ? "star" : "star-outline"}
                            size={10}
                            color="#FDB022"
                          />
                        ))}
                      </View>
                    </View>
                    <Text weight="regular" style={styles.reviewDate}>
                      {new Date(r.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </Text>
                  </View>
                  {r.comment ? (
                    <Text weight="regular" style={styles.reviewBody}>
                      {r.comment}
                    </Text>
                  ) : null}
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>

      <View
        style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 12) }]}
      >
        <View style={styles.chatCircle}>
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={24}
            color="#155EEF"
          />
        </View>
        <RNPressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !ready }}
          disabled={!ready}
          onPress={book}
          style={[styles.book, ready ? styles.bookReady : styles.bookIdle]}
        >
          <Text
            weight="medium"
            style={[styles.bookText, { color: ready ? "white" : "#155EEF" }]}
          >
            Book Appointment
          </Text>
        </RNPressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  empty: { color: Colors.neutral, textAlign: "center", marginTop: 16 },
  content: { paddingTop: 12, gap: 16, paddingBottom: 24 },
  profile: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#FCFCFC",
    borderRadius: 16,
    padding: 14,
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FCFCFC",
    alignItems: "center",
    justifyContent: "center",
  },
  today: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  todayText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#53B1FD",
  },
  name: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  meta: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FEFCE8",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: { fontSize: 12, lineHeight: 14.4, color: "#1A1A1A" },
  reviews: {
    fontSize: 12,
    lineHeight: 14.4,
    letterSpacing: -0.2,
    color: "#4D5761",
  },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  tab: {
    flex: 1,
    height: 33,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
  },
  tabActive: { borderBottomColor: "#155EEF" },
  tabText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#21100B",
  },
  card: { backgroundColor: "#FCFCFC", borderRadius: 16, padding: 14, gap: 16 },
  cardHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#0F172A",
  },
  month: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#155EEF",
  },
  dayLabel: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 40,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  dayNum: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: {
    width: "48.5%",
    height: 42,
    borderRadius: 16,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#B2CCFF",
    alignItems: "center",
    justifyContent: "center",
  },
  pillActive: { backgroundColor: "#155EEF", borderColor: "#155EEF" },
  pillText: {
    fontSize: 14,
    lineHeight: 14,
    letterSpacing: -0.2,
    color: "#1F2A37",
  },
  type: {
    flex: 1,
    height: 58,
    borderRadius: 16,
    backgroundColor: "#FCFCFC",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  typeActive: {
    backgroundColor: "#FAFAFA",
    borderColor: "#84ADFF",
    borderWidth: 2,
  },
  typeText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  body: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#21100B",
  },
  chip: { borderRadius: 25, paddingHorizontal: 16, paddingVertical: 8 },
  chipText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#0B0B0B",
  },
  review: {
    backgroundColor: "#FCFCFC",
    borderRadius: 16,
    padding: 14,
    gap: 16,
  },
  reviewTop: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  reviewer: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  reviewDate: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#9DA4AE",
  },
  reviewBody: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  bottom: {
    flexDirection: "row",
    gap: 12,
    paddingTop: 8,
    backgroundColor: "white",
  },
  chatCircle: {
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: "#EFF4FF",
    alignItems: "center",
    justifyContent: "center",
  },
  book: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  bookReady: { backgroundColor: "#155EEF", borderColor: "#155EEF" },
  bookIdle: { backgroundColor: "#EFF4FF", borderColor: "#B2CCFF" },
  bookText: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.2 },
});
