
import { useState, useEffect } from "react";
import { usePreferences } from "../context/PreferencesContext";
import { getHasSeenOnboarding } from "../storage/onboardingStorage";
import { AnimatedSplashScreen } from "../screens/AnimatedSplashScreen";
import { OnboardingScreen } from "../screens/OnboardingScreen";
import { RootNavigator } from "../navigation/RootNavigator";
import { useAuth } from "../context/AuthContext";
import { LoginScreen } from "../screens/LoginScreen";


export function AppShell() {
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [hasShownPostOnboardingSplash, setHasShownPostOnboardingSplash] = useState(false);

  const { preferences } = usePreferences();
  const { isAuthenticated } = useAuth();


  // Bootstrap onboarding state from storage
  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      const hasSeen = await getHasSeenOnboarding();
      if (isMounted) {
        setHasCompletedOnboarding(hasSeen);
        setIsBootstrapping(false);
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  // 1) While we are bootstrapping, show animated splash
  if (isBootstrapping) {
    return (
      <AnimatedSplashScreen
        // We don't really need onDone here, but we keep it for consistency
        onDone={() => {
          // no-op; actual bootstrapping finish is controlled by state
        }}
      />
    );
  }

  // 2) If onboarding is not completed, show onboarding
  if (!hasCompletedOnboarding) {
    return (
      <OnboardingScreen
        onDone={async () => {
          setHasCompletedOnboarding(true);
          await setHasSeenOnboarding();
        }}
      />
    );
  }

 // 3) Onboarding completed, but we may want to show a post-onboarding splash
if (
  preferences.showAnimatedSplashOnLaunch &&
  !hasShownPostOnboardingSplash
) {
  return (
    <AnimatedSplashScreen
      onDone={() => {
        setHasShownPostOnboardingSplash(true);
      }}
    />
  );
}

// 4) If not authenticated, show Login
if (!isAuthenticated) {
  return <LoginScreen />;
}

// 5) Normal app when authenticated
return <RootNavigator />;
}
