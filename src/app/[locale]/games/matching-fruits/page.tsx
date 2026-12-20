import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { Flex, Heading, Text } from '@/once-ui/components';
import { baseURL } from '@/app/resources';
import { Link } from '@/i18n/routing';
import styles from './page.module.scss';

const gameURL = '/games/matching-fruits-build/index.html';

export const metadata: Metadata = {
    title: 'Matching Candy',
    description: 'Play a colorful candy-matching puzzle: find three matching sweets and clear the board.',
    alternates: { canonical: `https://${baseURL}/games/matching-fruits` },
};

export default function MatchingCandy({ params: { locale } }: { params: { locale: string } }) {
    unstable_setRequestLocale(locale);

    return (
        <Flex as="section" fillWidth maxWidth="s" direction="column" alignItems="center" gap="l">
            <Flex fillWidth direction="column" gap="s">
                <Link className={styles.link} href="/">Back to home</Link>
                <Heading as="h1" variant="display-strong-s">Matching Candy</Heading>
                <Text onBackground="neutral-weak">
                    Find three matching candies and clear the board before your tray fills up.
                </Text>
            </Flex>
            <div className={styles.game}>
                <iframe
                    title="Play Matching Candy"
                    src={gameURL}
                    allowFullScreen
                />
            </div>
            <Text onBackground="neutral-weak">
                <a className={styles.link} href={gameURL}>Open the game directly</a>
            </Text>
        </Flex>
    );
}
