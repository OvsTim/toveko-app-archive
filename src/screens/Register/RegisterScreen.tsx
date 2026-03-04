import React from 'react';
import { View, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button } from '@components';
import { useRegisterController } from './useRegisterController';
import { styles } from './RegisterScreen.styles';

const BODY_TEXT =
  'Самостоятельная регистрация недоступна. Чтобы получить доступ, отправьте запрос на\nsupport@toweco.ru. Укажите название компании, ФИО и контакт.';
const LAST_SENTENCE = 'В рабочее время ответим и откроем доступ.';

/** Approximate header height (safe top + padding + row) so scroll content minHeight fills viewport */
const HEADER_APPROX = 100;

export function RegisterScreen() {
  const c = useRegisterController();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const contentMinHeight = height - HEADER_APPROX - insets.top;
  const bottomOffset = insets.bottom + 16;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.scrollContent,
        { minHeight: contentMinHeight, paddingBottom: bottomOffset },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>
        <View style={styles.body}>
          <Text variant="body" textBreakStrategy="balanced">
            {BODY_TEXT}
          </Text>
          <Text variant="body" textBreakStrategy="balanced" style={styles.lastSentence}>
            {LAST_SENTENCE}
          </Text>
        </View>
        <View style={styles.spacer} />
        <Button
          title="Запросить доступ"
          onPress={c.requestAccess}
          fullWidth
          containerStyle={styles.button}
        />
      </View>
    </ScrollView>
  );
}
