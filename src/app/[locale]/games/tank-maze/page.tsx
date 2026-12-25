import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { Flex, Heading, Text } from '@/once-ui/components';
import { baseURL } from '@/app/resources';
import { Link } from '@/i18n/routing';
import styles from './page.module.scss';

const gameURL = '/games/tank-maze-build/index.html';

export const metadata: Metadata = {
    title: 'Tank Maze',
    description: 'Escape 100 mazes, battle enemy tanks, and unlock the next challenge.',
    alternates: { canonical: `https://${baseURL}/games/tank-maze` },
};

export default function TankMaze({ params: { locale } }: { params: { locale: string } }) {
    unstable_setRequestLocale(locale);

    return (
        <Flex as="section" fillWidth maxWidth="s" direction="column" alignItems="center" gap="l">
            <Flex fillWidth direction="column" gap="s">
                <Link className={styles.link} href="/">Back to home</Link>
                <Heading as="h1" variant="display-strong-s">Tank Maze</Heading>
                <Text onBackground="neutral-weak">
                    Steer through the maze, destroy every enemy tank, and reach the opposite exit.
                    Use the circular joystick and FIRE button, and swap their sides to suit your hand.
                    Roads fit one, two, or three tanks side by side; steer sideways to switch lanes.
                    Tanks fire straight ahead, and maps grow every five levels.
                    On desktop, you can also use WASD / arrows and Space.
                </Text>
            </Flex>
            <div className={styles.game}>
                <iframe title="Play Tank Maze" src={gameURL} allowFullScreen />
            </div>
            <Text onBackground="neutral-weak">
                <a className={styles.link} href={gameURL}>Open the game directly</a>
            </Text>
        </Flex>
    );
}
