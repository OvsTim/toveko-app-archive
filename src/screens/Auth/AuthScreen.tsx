import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, Input, Button } from '@components';
import { useAuthController } from './useAuthController';
import { styles } from './AuthScreen.styles';
import { colors } from '../../types/theme';

export function AuthScreen() {
  const c = useAuthController();

  return (
    <KeyboardAvoidingView
      style={stylesKeyboardAvoid.fill}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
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
