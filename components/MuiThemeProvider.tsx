import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useTheme } from 'next-themes';
import React from 'react';

type MuiThemeProviderProps = {
  children: React.ReactNode;
};

const MuiThemeProvider = ({
  children,
}: MuiThemeProviderProps): React.JSX.Element => {
  const [mounted, setMounted] = React.useState(false);
  const { resolvedTheme } = useTheme();

  React.useEffect(() => setMounted(true), []);

  // The server can't know the user's theme, so render the default (dark) until mounted to avoid hydration mismatches
  const mode = mounted && resolvedTheme === 'light' ? 'light' : 'dark';

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: { mode },
        typography: { fontFamily: 'inherit' },
      }),
    [mode]
  );

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default MuiThemeProvider;
