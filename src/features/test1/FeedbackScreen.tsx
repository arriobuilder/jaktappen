import { useEffect, useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Chip,
  ChipRow,
  EmptyState,
  FormMessage,
  Screen,
  ScreenHeader,
  TextField,
  TextLink,
} from '@/components';
import { enabledKinds, kindLabel } from '@/cards';
import { isEnabled } from '@/config/features';
import type { CardKind } from '@/content/types';
import { test1, track } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { RadioGroup } from './components/RadioGroup';
import {
  ANSWERS,
  EXPERIENCES,
  TEXT_MAX,
  emptyDraft,
  toFeedback,
  validateFeedback,
  type FeedbackDraft,
  type FeedbackErrors,
} from './form';
import { markFeedbackSent } from './store';

type Status = 'idle' | 'sending' | 'error' | 'sent';

/** Berätta vad du tycker. Anonymt. Bara första frågan krävs. */
export function FeedbackScreen() {
  if (!isEnabled('test1.feedback')) {
    return (
      <Screen>
        <ScreenHeader title={t.test1.feedback.title} />
        <EmptyState title={t.test1.feedback.off} />
      </Screen>
    );
  }
  return <FeedbackForm />;
}

function FeedbackForm() {
  const theme = useTheme();
  const text = t.test1.feedback;
  const [draft, setDraft] = useState<FeedbackDraft>(emptyDraft);
  const [errors, setErrors] = useState<FeedbackErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const kinds = enabledKinds();

  useEffect(() => {
    track('feedback_opened');
  }, []);

  const update = <K extends keyof FeedbackDraft>(key: K, value: FeedbackDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (key === 'wouldUse') setErrors({});
  };

  const toggleKind = (kind: CardKind) =>
    update(
      'moreOf',
      draft.moreOf.includes(kind)
        ? draft.moreOf.filter((k) => k !== kind)
        : [...draft.moreOf, kind],
    );

  const submit = async () => {
    if (status === 'sending') return;
    const found = validateFeedback(draft);
    setErrors(found);
    if (found.wouldUse) return;
    const feedback = toFeedback(draft);
    setStatus('sending');
    try {
      await test1.submitFeedback(feedback);
      await markFeedbackSent();
      track('feedback_submitted', { wouldUse: feedback.wouldUse });
      setStatus('sent');
    } catch {
      // Svaren ligger kvar i formuläret, så att det går att försöka igen.
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <Screen>
        <View style={{ gap: theme.space.md }}>
          <AppText variant="display" accessibilityRole="header">
            {text.thanksTitle}
          </AppText>
          <FormMessage text={text.thanksText} />
        </View>
        <Button label={text.backHome} href="/" size="lg" />
      </Screen>
    );
  }

  const sending = status === 'sending';

  return (
    <Screen>
      <ScreenHeader title={text.title} />
      <AppText>{text.lead}</AppText>

      <RadioGroup
        label={text.wouldUse}
        note={text.required}
        options={ANSWERS.map((value) => ({ value, label: text.answers[value] }))}
        value={draft.wouldUse}
        onChange={(v) => update('wouldUse', v)}
        error={errors.wouldUse}
      />

      <TextField
        label={text.why}
        value={draft.why}
        onChangeText={(v) => update('why', v.slice(0, TEXT_MAX))}
        hint={text.maxLength(TEXT_MAX)}
        multiline
      />

      <View style={{ gap: theme.space.sm }}>
        <AppText variant="heading" accessibilityRole="header">
          {text.moreOf}
        </AppText>
        <AppText variant="meta" tone="muted">
          {text.optional}
        </AppText>
        <ChipRow>
          {kinds.map((kind) => (
            <Chip
              key={kind}
              label={kindLabel(kind)}
              selected={draft.moreOf.includes(kind)}
              onPress={() => toggleKind(kind)}
            />
          ))}
        </ChipRow>
      </View>

      <TextField
        label={text.missing}
        value={draft.missing}
        onChangeText={(v) => update('missing', v.slice(0, TEXT_MAX))}
        hint={text.maxLength(TEXT_MAX)}
        multiline
      />

      <RadioGroup
        label={text.experience}
        note={text.optional}
        options={EXPERIENCES.map((value) => ({ value, label: text.experiences[value] }))}
        value={draft.experience}
        onChange={(v) => update('experience', v)}
      />

      <View style={{ gap: theme.space.xs }}>
        <AppText tone="muted">{text.anonymous}</AppText>
        <View style={{ alignSelf: 'flex-start' }}>
          <TextLink href="/integritet" label={text.privacyLink} />
        </View>
      </View>

      <View style={{ gap: theme.space.md }}>
        {status === 'error' ? <FormMessage text={text.error} tone="error" /> : null}
        <Button
          label={sending ? text.sending : status === 'error' ? text.retry : text.submit}
          size="lg"
          onPress={submit}
          disabled={sending}
          accessibilityHint={sending ? text.sendingHint : undefined}
        />
      </View>
    </Screen>
  );
}
