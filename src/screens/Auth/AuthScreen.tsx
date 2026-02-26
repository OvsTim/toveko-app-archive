import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Input, Button } from '@components';
import { useAuthController } from './useAuthController';
import { styles } from './AuthScreen.styles';
import { colors, spacing } from '../../types/theme';

export function AuthScreen() {
  const c = useAuthController();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={stylesKeyboardAvoid.fill}
      behavior={Platform.OS === 'ios' ? 'height' : 'padding'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 0}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + spacing.xl * 4 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text variant="heading" style={styles.title}>
              Авторизация
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputSpacing}>
              <Input
                label="Логин"
                value={c.email}
                onChangeText={c.setEmail}
                state={c.emailState}
                errorMessage={c.emailError}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputSpacing}>
              <Input
                label="Пароль"
                value={c.password}
                onChangeText={c.setPassword}
                state={c.passwordState}
                errorMessage={c.passwordError}
                secureTextEntry
              />
            </View>

            <Button
              title="Войти"
              onPress={c.submit}
              loading={c.loading}
              fullWidth
              containerStyle={styles.button}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const stylesKeyboardAvoid = StyleSheet.create({
  fill: {
    backgroundColor: colors.background.bg,
    flex: 1,
  },
});
