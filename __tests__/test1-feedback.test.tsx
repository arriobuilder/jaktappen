import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { FEEDBACK_SENT_KEY, FeedbackScreen } from '@/features/test1';
import { storage, test1 } from '@/services';
import { t } from '@/text';

// Test1-profilen: feedback är på.
jest.mock('@/config/features', () => {
  const actual = jest.requireActual('@/config/features');
  const f = actual.featuresFor('test1');
  return { ...actual, features: f, isEnabled: (k: string) => f[k] };
});

const text = t.test1.feedback;

let submit: jest.SpyInstance;

beforeEach(async () => {
  await storage.clear();
  submit = jest.spyOn(test1, 'submitFeedback').mockResolvedValue(undefined);
});

afterEach(() => {
  submit.mockRestore();
});

async function open() {
  await renderRouter({ index: () => <FeedbackScreen /> });
  return screen.findByRole('header', { name: text.title });
}

describe('Test1, feedback', () => {
  it('har frågan som radioknappar, frågor och länk till integritet', async () => {
    await open();
    // Gruppen är inte en egen fokuspunkt (då skulle valen inte nås), så den hittas via namnet.
    expect(screen.getByLabelText(text.wouldUse).props.accessibilityRole).toBe('radiogroup');
    for (const a of ['ja', 'kanske', 'nej'] as const) {
      expect(screen.getByRole('radio', { name: text.answers[a] })).toBeTruthy();
    }
    expect(screen.getByLabelText(text.why)).toBeTruthy();
    expect(screen.getByLabelText(text.missing)).toBeTruthy();
    expect(screen.getByRole('header', { name: text.moreOf })).toBeTruthy();
    expect(screen.getByRole('checkbox', { name: t.train.kinds.single })).toBeTruthy();
    // Bildkort är av i Test1 och ska inte gå att välja.
    expect(screen.queryByRole('checkbox', { name: t.train.kinds['image-choice'] })).toBeNull();
    expect(screen.getByRole('radio', { name: text.experiences['nagra-ar'] })).toBeTruthy();
    expect(screen.getByRole('link', { name: text.privacyLink })).toBeTruthy();
  });

  it('första frågan krävs: fel läses upp och inget skickas', async () => {
    await open();
    await fireEvent.press(screen.getByRole('button', { name: text.submit }));
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText(text.wouldUseError)).toBeTruthy();
    expect(submit).not.toHaveBeenCalled();

    // Felet försvinner när man väljer.
    await fireEvent.press(screen.getByRole('radio', { name: text.answers.kanske }));
    expect(screen.queryByText(text.wouldUseError)).toBeNull();
  });

  it('skickar svaren och visar tack', async () => {
    await open();
    await fireEvent.press(screen.getByRole('radio', { name: text.answers.ja }));
    expect(screen.getByRole('radio', { name: text.answers.ja })).toBeChecked();
    await fireEvent.changeText(screen.getByLabelText(text.why), '  Bra frågor  ');
    await fireEvent.press(screen.getByRole('checkbox', { name: t.train.kinds.order }));
    await fireEvent.press(screen.getByRole('radio', { name: text.experiences.van }));
    await fireEvent.press(screen.getByRole('button', { name: text.submit }));

    expect(await screen.findByRole('header', { name: text.thanksTitle })).toBeTruthy();
    expect(submit).toHaveBeenCalledWith({
      wouldUse: 'ja',
      why: 'Bra frågor',
      moreOf: ['order'],
      experience: 'van',
    });
    expect(await storage.get(FEEDBACK_SENT_KEY)).toBe(true);
    expect(screen.getByRole('link', { name: text.backHome })).toBeTruthy();
  });

  it('vid fel visas ett meddelande, svaren ligger kvar och det går att försöka igen', async () => {
    submit.mockRejectedValueOnce(new Error('nät'));
    await open();
    await fireEvent.press(screen.getByRole('radio', { name: text.answers.nej }));
    await fireEvent.changeText(screen.getByLabelText(text.missing), 'Kartor');
    await fireEvent.press(screen.getByRole('button', { name: text.submit }));

    expect(await screen.findByText(text.error)).toBeTruthy();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByRole('radio', { name: text.answers.nej })).toBeChecked();
    expect(screen.getByLabelText(text.missing).props.value).toBe('Kartor');
    expect(await storage.get(FEEDBACK_SENT_KEY)).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: text.retry }));
    expect(await screen.findByRole('header', { name: text.thanksTitle })).toBeTruthy();
    expect(submit).toHaveBeenCalledTimes(2);
    expect(submit).toHaveBeenLastCalledWith({ wouldUse: 'nej', missing: 'Kartor' });
  });
});
