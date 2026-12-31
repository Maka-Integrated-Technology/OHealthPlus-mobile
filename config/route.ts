// config/route.ts - Navigation logic and hook
import { ROUTES } from "@/constants/routes";
import { Href, useRouter } from "expo-router";
import { useMemo } from "react";

type RouteParams = Record<string, string | number | boolean | undefined>;

// Builds "path?key=value", skipping undefined values
const buildPath = (path: string, params?: RouteParams): Href => {
  const query = Object.entries(params ?? {})
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
    .join("&");

  return (query ? `${path}?${query}` : path) as Href;
};

export const useAppRouter = () => {
  const router = useRouter(); // Expo's hook, NOT useAppRouter()

  return useMemo(() => {
    const navigate = (path: string, params?: RouteParams) =>
      router.push(buildPath(path, params));

    const navigateReplace = (path: string, params?: RouteParams) =>
      router.replace(buildPath(path, params));

    return {
      // Core
      push: navigate,
      replace: navigateReplace,
      back: () => router.back(),
      canGoBack: () => router.canGoBack(),
      goBackOrHome: () => {
        if (router.canGoBack()) router.back();
        else router.replace(ROUTES.HOME as Href);
      },

      // Onboarding
      toWelcome: () => navigateReplace(ROUTES.ONBOARDING),
      toLegalTerms: (params: { param: "terms" | "privacy" }) =>
        navigate(ROUTES.LEGAL_TERMS, params),

      // Authentication
      // toSignUp: () => navigateReplace(ROUTES.SIGN_UP),
      toSignUp: () => navigateReplace(`${ROUTES.SIGN_UP}?reset=1`),
      toSignIn: () => navigateReplace(ROUTES.SIGN_IN),
      toForgotPassword: () => navigate(ROUTES.FORGOT_PASSWORD),
      // `challengeId` is the opaque handle of the pending challenge (signup,
      // login code or MFA). It is not a credential; the code arrives by email.
      toEmailVerification: (params?: {
        email?: string;
        mode?: "signup" | "login" | "mfa" | "reset";
        challengeId?: string;
        resendAfterSeconds?: number;
      }) => navigate(ROUTES.EMAIL_VERIFICATION, params),
      // `challengeId` comes from the recovery email's link.
      toNewPassword: (params: { challengeId: string }) =>
        navigate(ROUTES.NEW_PASSWORD, params),
      toPasswordSuccess: () => navigateReplace(ROUTES.PASSWORD_SUCCESS),

      // Main app
      toHome: () => navigateReplace(ROUTES.HOME),
      toBookAppointments: () => navigate(ROUTES.BOOK_APPOINTMENT),
      /** Kept original (misspelled) name for call-site compatibility. */
      toAvailabeleProfessionals: (params?: {
        specialityId?: string;
        specialityName?: string;
      }) => navigate(ROUTES.AVAILABLE_PROFESSIONALS, params),
      toNurseCareCategory: (params?: {
        specialityId?: string;
        specialityName?: string;
      }) => navigate(ROUTES.NURSE_CARE_CATEGORY, params),
      toProfessionalProfile: (params?: { professionalId?: string }) =>
        navigate(ROUTES.PROFESSIONAL_PROFILE, params),
      toSelectDateTime: (params?: {
        professionalId?: string;
        consultationType?: string;
      }) => navigate(ROUTES.SELECT_DATE_TIME, params),
      toConfirmAppointment: (params?: {
        professionalId?: string;
        consultationType?: string;
        bookingDate?: string;
        bookingTime?: string;
        slotId?: string;
      }) => navigate(ROUTES.CONFIRM_APPOINTMENT, params),
      toAppointmentConfirmed: (params?: { bookingId?: string }) =>
        navigateReplace(ROUTES.APPOINTMENT_CONFIRMED, params),
      toAppointmentDetails: (params?: { id?: string }) =>
        navigate(ROUTES.APPOINTMENT_DETAILS, params),
      toVideoConsultationSetup: (params?: {
        appointmentId?: string;
        doctorName?: string;
      }) => navigate(ROUTES.VIDEO_CONSULTATION_SETUP, params),
      toVideoCall: (params?: { appointmentId?: string; doctorName?: string }) =>
        navigate(ROUTES.VIDEO_CALL, params),
      toConsultationCompleted: (params?: {
        doctorName?: string;
        appointmentId?: string;
      }) => navigate(ROUTES.CONSULTATION_COMPLETED, params),
      toNurseSchedule: (params?: { professionalId?: string }) =>
        navigate(ROUTES.NURSE_SCHEDULE, params),
      toNursePatientDetails: (params?: Record<string, string>) =>
        navigate(ROUTES.NURSE_PATIENT_DETAILS, params),
      toNurseConfirm: (params?: Record<string, string>) =>
        navigate(ROUTES.NURSE_CONFIRM, params),
      toNursePayment: () =>
        navigate(ROUTES.APPOINTMENT_PAYMENT_METHOD, { kind: "nurse" }),
      toNurseSuccess: () => navigateReplace(ROUTES.NURSE_SUCCESS),
      toAppointmentPaymentMethod: (params?: {
        professionalId?: string;
        consultationType?: string;
        bookingDate?: string;
        bookingTime?: string;
        cardLast4?: string;
      }) => navigate(ROUTES.APPOINTMENT_PAYMENT_METHOD, params),
      toAddCard: (params?: {
        kind?: string;
        professionalId?: string;
        consultationType?: string;
        bookingDate?: string;
        bookingTime?: string;
      }) => navigate(ROUTES.ADD_CARD, params),
      toChatConsultation: (params?: {
        appointmentId?: string;
        doctorName?: string;
      }) => navigate(ROUTES.CHAT_CONSULTATION, params),
      toAppointmentSummary: (params?: { appointmentId?: string }) =>
        navigate(ROUTES.APPOINTMENT_SUMMARY, params),

      // Lab tests
      toLaboratory: () => navigate(ROUTES.LABORATORY),
      toLabEnableLocation: (params?: { next?: "laboratory" | "chooseLab" }) =>
        navigate(ROUTES.LAB_ENABLE_LOCATION, params),
      toUploadTestRequest: (params?: {
        fileName?: string;
        fileSize?: string;
      }) => navigate(ROUTES.UPLOAD_TEST_REQUEST, params),
      toUploadTestRequestCamera: () =>
        navigate(ROUTES.UPLOAD_TEST_REQUEST_CAMERA),
      toReadingTestRequest: () => navigate(ROUTES.READING_TEST_REQUEST),
      toExtractedTests: () => navigate(ROUTES.EXTRACTED_TESTS),
      toChooseLab: () => navigate(ROUTES.CHOOSE_LAB),
      toLabOverview: (params: { labId: string }) =>
        navigate(ROUTES.LAB_OVERVIEW, params),
      toSelectLabDateTime: (params: { labId: string }) =>
        navigate(ROUTES.SELECT_LAB_DATE_TIME, params),
      toReviewLabBooking: (params: {
        labId: string;
        date?: string;
        time?: string;
      }) => navigate(ROUTES.REVIEW_LAB_BOOKING, params),
      toLabBookingConfirmed: (params?: {
        bookingId?: string;
        labId?: string;
      }) => navigateReplace(ROUTES.LAB_BOOKING_CONFIRMED, params),
      toSearchTests: () => navigate(ROUTES.SEARCH_TESTS),
      toMyTests: () => navigate(ROUTES.MY_TESTS),
      toLabTestResultDetail: (params?: { id?: string }) =>
        navigate(ROUTES.LAB_TEST_RESULT_DETAIL, params),

      // Pharmacy
      toFindPharmacy: () => navigate(ROUTES.FIND_PHARMACY),
      toPharmacies: () => navigate(ROUTES.PHARMACIES),
      toPharmacyMarketplace: (params?: { pharmacyId?: string; tab?: string }) =>
        navigate(ROUTES.PHARMACY_MARKETPLACE, params),
      toMedicineOverview: (params: { id: string }) =>
        navigate(ROUTES.MEDICINE_OVERVIEW, params),
      toPharmacyCart: () => navigate(ROUTES.PHARMACY_CART),
      toPharmacyCheckout: () => navigate(ROUTES.PHARMACY_CHECKOUT),
      toPharmacyPaymentSuccess: (params?: { orderId?: string }) =>
        navigateReplace(ROUTES.PHARMACY_PAYMENT_SUCCESS, params),
      toTrackOrder: (params?: { orderId?: string }) =>
        navigate(ROUTES.TRACK_ORDER, params),

      toAIHealthAssistant: () => navigate(ROUTES.AI_HEALTH_ASSISTANT),

      // Profile
      toProfile: () => navigate(ROUTES.PROFILE),
      toPersonalInformation: () => navigate(ROUTES.PERSONAL_INFORMATION),
      toChangePassword: () => navigate(ROUTES.CHANGE_PASSWORD),
      toNotifications: () => navigate(ROUTES.NOTIFICATIONS),
      toTermsAndConditions: () => navigate(ROUTES.TERMS_AND_CONDITIONS),
      toLanguage: () => navigate(ROUTES.LANGUAGE),
      toHelp: () => navigate(ROUTES.HELP),
      toPrivacyPolicy: () => navigate(ROUTES.PRIVACY_POLICY),
      toFavourites: () => navigate(ROUTES.FAVOURITES),

      // Medical records
      toMedicalRecords: () => navigate(ROUTES.MEDICAL_RECORDS),
      toGeneralInformation: () => navigate(ROUTES.GENERAL_INFORMATION),
      toUpdateGeneralInformation: () =>
        navigate(ROUTES.UPDATE_GENERAL_INFORMATION),
      toAllergies: () => navigate(ROUTES.ALLERGIES),
      toAddAllergy: () => navigate(ROUTES.ADD_ALLERGY),
      toLabResults: () => navigate(ROUTES.LAB_RESULTS),
      toLabResultDetail: (params: { id: string }) =>
        navigate(ROUTES.LAB_RESULT_DETAIL, params),
      toHealthConditions: () => navigate(ROUTES.HEALTH_CONDITIONS),
      toAddHealthCondition: () => navigate(ROUTES.ADD_HEALTH_CONDITION),
      toAddOtherCondition: () => navigate(ROUTES.ADD_OTHER_CONDITION),

      // Events
      toEvents: () => navigate(ROUTES.ALL_EVENTS),
      toEventPreview: (params?: {
        id?: string;
        image?: string;
        title?: string;
        location?: string;
        date: string;
        attendees?: number;
      }) => navigate(ROUTES.EVENTS_PREVIEW, params),

      // Paywall
      toSubscription: () => navigate(ROUTES.SUBSCRIPTION),
      toUpgradePlan: (params?: { plan?: string; cycle?: string }) =>
        navigate(ROUTES.UPGRADE_PLAN, params),
      toPaywall: () => navigate(ROUTES.PREMIUM_PAYWALL),
      toAIPaywall: () => navigate(ROUTES.AI_PAYWALL),
      toMySubscription: () => navigate(ROUTES.MY_SUBSCRIPTION),
      toPaymentSuccess: (params?: { plan?: string; amount?: string }) =>
        navigateReplace(ROUTES.PAYMENT_SUCCESS, params),

      toHealthTracker: () => navigate(ROUTES.HEALTH_TRACKER),
    };
  }, [router]);
};
