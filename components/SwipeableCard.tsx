import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const SWIPE_LIMIT = width * 0.4;

interface SwipeableCardProps {
    label: string;
    imageSource: any;
    onSwipeLeft?: () => void;
    onSwipeRight?: () => void;
    isActive?: boolean;
    stackIndex?: number;
}

const SwipeableCard: React.FC<SwipeableCardProps> = ({
    label,
    imageSource,
    onSwipeLeft,
    onSwipeRight,
    isActive = true,
    stackIndex = 0,
}) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const opacity = useSharedValue(1);

    useEffect(() => {
        translateX.value = 0;
        translateY.value = 0;
        opacity.value = 1;
    }, [label, translateX, translateY, opacity]);

    const panGesture = Gesture.Pan()
        .enabled(isActive)
        .onUpdate((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
        })
        .onEnd((event) => {
            if (Math.abs(translateX.value) > SWIPE_LIMIT) {
                const direction = translateX.value > 0 ? 'right' : 'left';
                const destination = direction === 'right' ? width * 1.2 : -width * 1.2;

                translateX.value = withSpring(destination, {
                    velocity: event.velocityX,
                });
                translateY.value = withSpring(event.velocityY * 0.1);
                opacity.value = withTiming(0.35, { duration: 150 });

                const callback = direction === 'right' ? onSwipeRight : onSwipeLeft;
                if (callback) {
                    runOnJS(callback)();
                }
            } else {
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-width, 0, width],
            [-20, 0, 20]
        );

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value + stackIndex * 12 },
                { rotate: `${rotate}deg` },
                { scale: 1 - stackIndex * 0.04 },
            ],
            opacity: opacity.value,
            zIndex: 100 - stackIndex,
        };
    });

    return (
        <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.card, animatedStyle]}>
                <Image source={imageSource} style={styles.image} resizeMode="cover" />
                <Text style={styles.text}>{label}</Text>
            </Animated.View>
        </GestureDetector>
    );
};

export default SwipeableCard;

const styles = StyleSheet.create({
    card: {
        width: width - 60,
        height: 220,
        backgroundColor: '#6366F1',
        borderRadius: 20,
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        position: 'absolute',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    text: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginLeft: 20,
        marginBottom: 20,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        width: undefined,
        height: undefined,
    },
});
