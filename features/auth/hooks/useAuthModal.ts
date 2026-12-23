import { useAppRouter } from "@/config/route";
import { getApiErrorMessage } from "@/utils/apiError";
import { useState } from "react";
import { useGoogleOAuth } from "./useAuth";
import useSocialAuth from "./useSocialAuth";

export default function useAuthModal() {
  const [modalVisible, setModalVisible] = useState(false);

  const router = useAppRouter();

  const handleSkip = () => {
    router.toSignIn();
  };

  const signIn = () => {
    router.toSignIn();
  };

  const createAccount = () => {
    router.toSignUp();
  };

  const { mutateAsync: googleOAuth } = useGoogleOAuth();

  const { handleGoogleSignIn, handleAppleAuth: handleAppleSignIn } =
    useSocialAuth({
      googleOAuth,

      onSession: () => {
        router.toHome();
      },

      onMFA: (challengeId: string) => {
        router.toEmailVerification({
          mode: "mfa",
          challengeId,
        });
      },

      onContactVerification: (
        challengeId: string,
        resendAfterSeconds: number,
      ) => {
        router.toEmailVerification({
          mode: "signup",
          challengeId,
          resendAfterSeconds,
        });
      },

      getApiErrorMessage,
    });

  return {
    modalVisible,
    handleSkip,
    createAccount,
    signIn,
    handleGoogleSignIn,
    handleAppleSignIn,
    setModalVisible,
  };
}
