import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native';
import { AdonisTheme } from '../constants/AdonisTheme';

interface AdonisButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const AdonisButton: React.FC<AdonisButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    style,
    textStyle
}) => {
    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onPress();
    };

    const getColors = (): [string, string] => {
        switch (variant) {
            case 'primary': return [AdonisTheme.colors.primary, '#4D00B0'];
            case 'secondary': return [AdonisTheme.colors.secondary, '#00A0AA'];
            default: return ['transparent', 'transparent'];
        }
    };

    return (
        <Pressable onPress={handlePress} style={({ pressed }) => [
            styles.container,
            variant === 'outline' && styles.outline,
            pressed && styles.pressed,
            style
        ]}>
            {variant !== 'outline' ? (
                <LinearGradient
                    colors={getColors()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={[styles.text, textStyle]}>{title}</Text>
                </LinearGradient>
            ) : (
                <Text style={[styles.text, { color: AdonisTheme.colors.primary }, textStyle]}>{title}</Text>
            )}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: AdonisTheme.roundness.md,
        overflow: 'hidden',
        height: 54,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: AdonisTheme.spacing.lg,
    },
    outline: {
        borderWidth: 1,
        borderColor: AdonisTheme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    text: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
});
