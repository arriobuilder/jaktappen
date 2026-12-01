import { fireEvent, screen } from '@testing-library/react-native';
import { useLocalSearchParams } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';

import { NewsItemScreen } from '@/features/news/NewsItemScreen';
import { NewsListScreen } from '@/features/news/NewsListScreen';
import { mockNews } from '@/mock/news';
import { t } from '@/text';

function Item() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <NewsItemScreen id={String(id)} />;
}

describe('Nytt', () => {
  it('går från listan till en nyhet', async () => {
    await renderRouter(
      { 'laget/nytt/index': () => <NewsListScreen />, 'laget/nytt/[id]': Item },
      { initialUrl: '/laget/nytt' },
    );

    expect(screen.getByRole('header', { name: t.team.news.title })).toBeTruthy();
    for (const n of mockNews) expect(await screen.findByText(n.title)).toBeTruthy();
    expect(screen.getAllByText(new RegExp(t.team.news.videoSoon)).length).toBeGreaterThan(0);

    // Nyhetsbrevet är inte kopplat: fältet har etikett och e-posttangentbord, knappen är avstängd.
    const email = screen.getByLabelText(t.team.news.newsletter.label);
    expect(email.props.keyboardType).toBe('email-address');
    expect(
      screen.getByRole('button', { name: t.team.news.newsletter.submit, disabled: true }),
    ).toBeTruthy();

    await fireEvent.press(screen.getByRole('link', { name: new RegExp(mockNews[1].title) }));

    expect(await screen.findByRole('header', { name: mockNews[1].title })).toBeTruthy();
    expect(screen.getByText(mockNews[1].lead)).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Exempelrubrik' })).toBeTruthy();
    expect(screen.getByText('Punkt ett (låtsas)')).toBeTruthy();
  });

  it('visar tomt läge för okänd nyhet', async () => {
    await renderRouter({ index: () => <NewsItemScreen id="finns-inte" /> });
    expect(await screen.findByText(t.team.news.notFound)).toBeTruthy();
  });
});
