import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <MantineProvider
      withGlobalStyles
      withNormalizeCSS
      theme={{
        colorScheme: 'light',
        colors: {
          brand: [
            '#f0f5ff',
            '#d6e4ff',
            '#adc6ff',
            '#85a5ff',
            '#597ef7',
            '#2f54eb',
            '#1d39c4',
            '#10239e',
            '#061178',
            '#030852',
          ],
          dark: [
            '#d8d8d8',
            '#acacac',
            '#8c8c8c',
            '#696969',
            '#575757',
            '#424242',
            '#2e2e2e',
            '#1f1f1f',
            '#141414',
            '#0a0a0a',
          ],
        },
        primaryColor: 'brand',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        components: {
          Button: {
            styles: {
              root: {
                fontWeight: 500,
              },
            },
          },
        },
      }}
    >
      <Notifications position="top-right" />
        <Component {...pageProps} />
    </MantineProvider>
  );
}