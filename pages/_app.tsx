import { AppCacheProvider } from '@mui/material-nextjs/v16-pagesRouter';
import { ThemeProvider } from 'next-themes';
import type { AppProps } from 'next/app';
import React from 'react';
import MuiThemeProvider from '../components/MuiThemeProvider';
import '../styles/globals.css';

const MyApp = (props: AppProps): React.JSX.Element => {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <ThemeProvider attribute="class" enableSystem={false} defaultTheme="dark">
        <MuiThemeProvider>
          <Component {...pageProps} />
        </MuiThemeProvider>
      </ThemeProvider>
    </AppCacheProvider>
  );
};

export default MyApp;
