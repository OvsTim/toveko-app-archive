import React from 'react';
import { View, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Input, Button } from '@components';
import { useAuthController } from './useAuthController';
import { styles } from './AuthScreen.styles';
import { colors, spacing } from '../../types/theme';

export function AuthScreen() {
  const c = useAuthController();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const visibleHeight = height - insets.top - insets.bottom;

  return (
    <View style={stylesScreen.fill}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            minHeight: visibleHeight,
            paddingTop: insets.top,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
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
                containerStyle={styles.inputNoMargin}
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
            <View style={styles.passwordBlock}>
              <Input
                containerStyle={styles.inputNoMargin}
                label="Пароль"
                value={c.password}
                onChangeText={c.setPassword}
                state={c.passwordState}
                errorMessage={c.passwordError}
                errorPosition="absolute"
                secureTextEntry
              />
            </View>

            <View style={styles.buttons}>
              <Button
                title="Войти"
                onPress={c.submit}
                disabled={c.isLoginDisabled}
                loading={c.loading}
                fullWidth
                containerStyle={styles.button}
              />
              <Button
                title="Регистрация"
                variant="ghost"
                onPress={c.goToRegister}
                fullWidth
                containerStyle={styles.button}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const stylesScreen = StyleSheet.create({
  fill: {
    backgroundColor: colors.background.bg,
    flex: 1,
  },
});
