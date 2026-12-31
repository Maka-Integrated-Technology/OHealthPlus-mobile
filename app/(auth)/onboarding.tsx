import BrandLogo from "@/components/BrandLogo";
import AuthModal from "@/features/auth/components/AuthModal";
import { OnboardingContent } from "@/features/auth/components/onboardComponent";

import { onboardingData } from "@/features/auth/constants/onboardingData";
import useAuthModal from "@/features/auth/hooks/useAuthModal";
import { OnboardingSlide } from "@/features/auth/types/onboarding";
import { useContentWidth } from "@/hooks/useContentWidth";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  View,
  type ListViewToken as ViewToken,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabTwoScreen() {
  const screenWidth = useContentWidth();
  const flatListRef = useRef<FlatList<any>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const {
    createAccount,
    modalVisible,
    setModalVisible,
    handleGoogleSignIn,
    handleAppleSignIn,

    signIn,
  } = useAuthModal();

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    },
    [], // Empty dependency array - function never changes
  );

  const viewabilityConfig = useMemo(
    () => ({
      itemVisiblePercentThreshold: 50,
    }),
    [],
  );

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      setModalVisible(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/*image header */}
      <View
        style={{
          position: "absolute",
          top: 78 - 20,
          alignSelf: "center",
          zIndex: 2,
        }}
      >
        <BrandLogo />
      </View>

      {/*Onboarding Image slider */}
      <FlatList
        data={onboardingData}
        ref={flatListRef}
        pagingEnabled
        horizontal
        renderItem={({ item }: { item: OnboardingSlide }) => (
          <View style={[styles.onboardImageContainer, { width: screenWidth }]}>
            <Image style={styles.onboardImage} source={item.image} />
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
        style={[styles.imageContainer, { width: screenWidth }]}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />

      {/*Onboarding Content text */}
      <OnboardingContent
        title1={onboardingData[currentIndex].header}
        title={onboardingData[currentIndex].description}
        currentIndex={currentIndex}
        totalSlides={onboardingData.length}
        onNext={handleNext}
      />

      {/*onboard Auth modal */}
      <AuthModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        createAccount={createAccount}
        handleGoogleSignIn={handleGoogleSignIn}
        handleAppleSignIn={handleAppleSignIn}
        signIn={signIn}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    height: "50%",
    marginTop: -30,
  },
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  onboardImageContainer: {
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  onboardImage: {
    width: "90%",
    objectFit: "contain",
    alignItems: "center",
  },

});
