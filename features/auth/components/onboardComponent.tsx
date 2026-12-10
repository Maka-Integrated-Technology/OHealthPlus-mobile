import { DescriptionObj } from "../types/onboarding";
import Button from "@/components/Button";
import Colors from "@/constants/Colors";
import { View, StyleSheet, Image } from "react-native";
import { Text } from "@/components/Text";

interface OnboardingContentProps {
    title1: string;
    title: string | DescriptionObj[];
    currentIndex: number;
    totalSlides: number;
    onNext: () => void;
}

export const OnboardingContent = ({
    title1,
    title,
    currentIndex,
    totalSlides,
    onNext,
}: OnboardingContentProps) => {
    return (
        <View style={styles.container}>

            <View style={styles.textContainer}>

                {/*Onboard title */}
                <Text weight="semibold" style={[styles.title1]} >{title1}</Text>


                {/*Onboard description */}
                {typeof title === "string" ? (
                    <Text color="#4D5761" style={styles.title}>{title}</Text>
                ) : (
                    <View style={styles.descriptionContainer}>
                        {title.map((item, index) => (
                            <View key={index} style={styles.descriptionItem}>
                                <Image source={item.icon} style={styles.icon} />
                                <Text color="#4D5761" style={styles.description}>{item.description}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </View>



            {/*Onboard dots */}
            <View style={styles.dotsContainer}>
                <View style={styles.dots}>
                    {Array.from({ length: totalSlides }).map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                index === currentIndex && styles.activeDot,
                            ]}
                        />
                    ))}
                </View>
            </View>

            <Button onPress={onNext} style={styles.button} size="lg" arrowRight>
                Get Started
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        width: "100%",
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    textContainer: {
        marginBottom: 40,
        width: '100%',
    },
    title1: {
        fontSize: 26,
        lineHeight: 28.6,
        letterSpacing: -0.8,
        color: "#161A1D",
        marginBottom: 4,
        textAlign: "left",
        // fontWeight: '700',
    },
    title: {
        fontSize: 16,
        lineHeight: 19.2,
        letterSpacing: -0.8,
        marginBottom: 10,
        textAlign: "left",
        color: '#4D5761',
    },
    descriptionContainer: {
        gap: 6,
        marginTop: 12,
    },
    descriptionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    icon: {
        width: 38,
        height: 38,
        resizeMode: 'contain',
    },
    description: {
        fontSize: 16,
        lineHeight: 19.2,
        letterSpacing: -0.8,
        color: '#4D5761',
        flex: 1,
    },
    button: {
        width: "100%",
        marginTop: 20,
    },
    dotsContainer: {
        alignItems: "center",
        marginBottom: 30,
    },
    dots: {
        flexDirection: "row",
        gap: 4,
    },
    dot: {
        backgroundColor: "#D1E0FF",
        height: 8,
        width: 8,
        borderRadius: 3,
    },
    activeDot: {
        backgroundColor: Colors.primary,
        width: 16,
    },
});
