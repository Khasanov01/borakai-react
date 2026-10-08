import '@mui/material/Stack';
import '@mui/material/Box';
import { SystemProps } from '@mui/system';
import { Theme } from '@mui/material/styles';

declare module '@mui/material/Stack' {
  interface StackOwnProps extends SystemProps<Theme> {
    display?: any;
    flexDirection?: any;
    justifyContent?: any;
    alignItems?: any;
    minWidth?: any;
    maxWidth?: any;
    height?: any;
    width?: any;
  }
}

declare module '@mui/material/Box' {
  interface BoxOwnProps extends SystemProps<Theme> {
    display?: any;
    flexDirection?: any;
    justifyContent?: any;
    alignItems?: any;
    minWidth?: any;
    maxWidth?: any;
    height?: any;
    width?: any;
  }
}
