// ============================================
// constants/routes.ts - Route path definitions
// ============================================
export const ROUTES = {
    // ============================================
    // Onboarding Routes
    // ============================================
    ONBOARDING: "/(auth)/onboarding",

    // ============================================
    // Authentication Routes
    // ============================================

    SIGN_UP: "/(auth)/signup",
    SIGN_IN: "/(auth)/signin",
    LEGAL_TERMS: "/(auth)/legalTerm",
    FORGOT_PASSWORD: "/(auth)/ForgotPassword",
    NEW_PASSWORD: "/(auth)/NewPassword",
    EMAIL_VERIFICATION: "/(auth)/EmailVerification",
    PASSWORD_SUCCESS: "/(auth)/PasswordResetSuccess",
    MANIFESTATION_ASPECTS: "/(auth)/ManifestationAspects",

    // ============================================
    // Main App Routes
    // ============================================

    HOME: "/(tabs)",
    PROFILE: "/(tabs)/profile",

    // ============================================
    // SCREENS
    // ============================================
    FAVOURITES: "/()/screens/Favourites",
    ALL_EVENTS: "/screens/AllEvents",
    EVENTS_PREVIEW: "/screens/EventPreview",
    BOOK_APPOINTMENT: "/screens/appointments/BookAppointment",
    AVAILABLE_PROFESSIONALS: "/screens/appointments/AvailableProfessionals",
    PROFESSIONAL_PROFILE: "/screens/appointments/ProfessionalProfile",
    NURSE_CARE_CATEGORY: "/screens/appointments/NurseCareCategory",
    SELECT_DATE_TIME: "/screens/appointments/SelectDateTime",
    CONFIRM_APPOINTMENT: "/screens/appointments/ConfirmAppointment",
    APPOINTMENT_CONFIRMED: "/screens/appointments/AppointmentConfirmed",
    APPOINTMENT_DETAILS: "/screens/appointments/AppointmentDetails",
    VIDEO_CONSULTATION_SETUP: "/screens/appointments/VideoConsultationSetup",
    VIDEO_CALL: "/screens/appointments/VideoCall",
    CONSULTATION_COMPLETED: "/screens/appointments/ConsultationCompleted",
    NURSE_SCHEDULE: "/screens/appointments/NurseSchedule",
    NURSE_PATIENT_DETAILS: "/screens/appointments/NursePatientDetails",
    NURSE_CONFIRM: "/screens/appointments/NurseConfirm",
    NURSE_SUCCESS: "/screens/appointments/NurseSuccess",
    APPOINTMENT_PAYMENT_METHOD: "/screens/appointments/PaymentMethod",
    ADD_CARD: "/screens/appointments/AddCard",
    CHAT_CONSULTATION: "/screens/appointments/ChatConsultation",
    APPOINTMENT_SUMMARY: "/screens/appointments/AppointmentSummary",

    // ============================================
    // Lab Test Booking Routes
    // ============================================
    LABORATORY: "/screens/labs/Laboratory",
    LAB_ENABLE_LOCATION: "/screens/labs/EnableLocation",
    UPLOAD_TEST_REQUEST: "/screens/labs/UploadTestRequest",
    UPLOAD_TEST_REQUEST_CAMERA: "/screens/labs/Camera",
    READING_TEST_REQUEST: "/screens/labs/ReadingTestRequest",
    EXTRACTED_TESTS: "/screens/labs/ExtractedTests",
    CHOOSE_LAB: "/screens/labs/ChooseLab",
    LAB_OVERVIEW: "/screens/labs/LabOverview",
    SELECT_LAB_DATE_TIME: "/screens/labs/SelectDateTime",
    REVIEW_LAB_BOOKING: "/screens/labs/ReviewBooking",
    LAB_BOOKING_CONFIRMED: "/screens/labs/BookingConfirmed",
    SEARCH_TESTS: "/screens/labs/SearchTests",
    MY_TESTS: "/screens/labs/MyTests",
    LAB_TEST_RESULT_DETAIL: "/screens/labs/TestResultDetail",

    // ============================================
    // Pharmacy Routes
    // ============================================
    FIND_PHARMACY: "/screens/pharmacy/FindPharmacy",
    PHARMACIES: "/screens/pharmacy/Pharmacies",
    PHARMACY_MARKETPLACE: "/screens/pharmacy/Marketplace",
    MEDICINE_OVERVIEW: "/screens/pharmacy/MedicineOverview",
    PHARMACY_CART: "/screens/pharmacy/Cart",
    PHARMACY_CHECKOUT: "/screens/pharmacy/Checkout",
    PHARMACY_PAYMENT_SUCCESS: "/screens/pharmacy/PaymentSuccess",
    TRACK_ORDER: "/screens/pharmacy/TrackOrder",

    // ============================================
    // Messages Routes
    // ============================================
    AI_HEALTH_ASSISTANT: "/screens/messages/AIHealthAssistant",

    // ============================================
    // Profile Routes
    // ============================================
    PERSONAL_INFORMATION: "/screens/profile/PersonalInformation",
    CHANGE_PASSWORD: "/screens/profile/ChangePassword",
    NOTIFICATIONS: "/screens/profile/Notifications",
    TERMS_AND_CONDITIONS: "/screens/profile/TermsAndConditions",
    PRIVACY_POLICY: "/screens/profile/PrivacyPolicy",
    LANGUAGE: "/screens/profile/Language",
    HELP: "/screens/profile/Help",

    // ============================================
    // Medical Records Routes
    // ============================================
    MEDICAL_RECORDS: "/screens/medical/MedicalRecords",
    GENERAL_INFORMATION: "/screens/medical/GeneralInformation",
    UPDATE_GENERAL_INFORMATION: "/screens/medical/UpdateGeneralInformation",
    ALLERGIES: "/screens/medical/Allergies",
    ADD_ALLERGY: "/screens/medical/AddAllergy",
    LAB_RESULTS: "/screens/medical/LabResults",
    LAB_RESULT_DETAIL: "/screens/medical/LabResultDetail",
    HEALTH_CONDITIONS: "/screens/medical/HealthConditions",
    ADD_HEALTH_CONDITION: "/screens/medical/AddHealthCondition",
    ADD_OTHER_CONDITION: "/screens/medical/AddOtherCondition",

    // ============================================
    // Paywall Routes
    // ============================================
    PAYWALL: "/(paywall)",
    SUBSCRIPTION: "/(paywall)/screens/Subscription",
    UPGRADE_PLAN: "/(paywall)/screens/UpgradePlan",
    PAYMENT_SUCCESS: "/(paywall)/screens/PaymentSuccess",
    PREMIUM_PAYWALL: "/(paywall)/screens/Paywall",
    AI_PAYWALL: "/(paywall)/screens/AIPaywall",
    MY_SUBSCRIPTION: "/(paywall)/screens/MySubscription",

    // ============================================
    // Profile Routes (add when needed)
    // ============================================
    // PROFILE: '/(profile)',
    // USER_PROFILE: '/(profile)/screens/UserProfile',
    // EDIT_PROFILE: '/(profile)/screens/EditProfile',
    // SETTINGS: '/(profile)/screens/Settings',

    // ============================================
    // Health Tracker Routes
    // ============================================
    HEALTH_TRACKER: "/screens/tracker/HealthTracker",
} as const;
