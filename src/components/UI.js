import React from 'react';
import { TextInput, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

export const CustomInput = ({ error, ...props }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholderTextColor={theme.colors.textSecondary}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export const CustomButton = ({ title, onPress, variant = 'primary', style, textStyle }) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary': return theme.colors.primaryDark;
      case 'outline': return 'transparent';
      default: return theme.colors.primaryDark;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary': return theme.colors.white;
      case 'outline': return theme.colors.primaryDark;
      default: return theme.colors.white;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        variant === 'outline' && styles.buttonOutline,
        style
      ]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: getTextColor() }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  input: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.caption.fontSize,
    marginTop: theme.spacing.xs,
  },
  button: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: theme.spacing.md,
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: theme.colors.primaryDark,
  },
  buttonText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: 'bold',
  },
});
