import type { Components, Theme } from '@mui/material/styles';
import { radii } from './tokens';

export const createComponentOverrides = (): Components<Theme> => ({
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      ':root': {
        '--floren-olive-deep': theme.palette.mode === 'light' ? '#1E2419' : '#DCE0D4',
        '--floren-olive': theme.palette.primary.main,
        '--floren-olive-soft': theme.palette.text.secondary,
        '--floren-ivory': theme.palette.background.default,
        '--floren-peach': theme.palette.secondary.main,
        '--floren-blush': theme.palette.mode === 'light' ? '#E3CDC4' : '#C9B0A7',
        '--floren-mist': theme.palette.info.main,
        '--floren-radius-sm': `${radii.sm}px`,
        '--floren-radius-md': `${radii.md}px`,
        colorScheme: theme.palette.mode,
      },
      html: {
        scrollBehavior: 'smooth',
      },
      body: {
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
      '::selection': {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
      },
      a: {
        color: 'inherit',
        textDecorationThickness: '1px',
        textUnderlineOffset: '0.2em',
      },
    }),
  },
  MuiButtonBase: {
    defaultProps: {
      disableRipple: false,
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: radii.none,
        paddingInline: theme.spacing(3),
        paddingBlock: theme.spacing(1.25),
        minHeight: 44,
        transition: theme.transitions.create(
          ['background-color', 'color', 'border-color', 'transform', 'box-shadow'],
          { duration: theme.transitions.duration.short },
        ),
        '&:hover': {
          transform: 'translateY(-2px)',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '&:hover': { transform: 'none' },
        },
      }),
      contained: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        '&:hover': {
          backgroundColor: theme.palette.primary.dark,
        },
      }),
      outlined: ({ theme }) => ({
        borderColor: theme.palette.divider,
        borderWidth: 1,
        '&:hover': {
          borderColor: theme.palette.primary.main,
          backgroundColor: 'transparent',
        },
      }),
      text: {
        paddingInline: 12,
      },
    },
  },
  MuiLink: {
    defaultProps: {
      underline: 'hover',
    },
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.text.primary,
        transition: theme.transitions.create(['color', 'opacity'], {
          duration: theme.transitions.duration.short,
        }),
        '&:hover': {
          color: theme.palette.secondary.main,
        },
      }),
    },
  },
  MuiContainer: {
    defaultProps: {
      maxWidth: 'xl',
    },
    styleOverrides: {
      root: ({ theme }) => ({
        paddingInline: theme.spacing(2.5),
        [theme.breakpoints.up('sm')]: {
          paddingInline: theme.spacing(4),
        },
        [theme.breakpoints.up('md')]: {
          paddingInline: theme.spacing(6),
        },
        [theme.breakpoints.up('lg')]: {
          paddingInline: theme.spacing(10),
        },
      }),
    },
  },
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
        borderRadius: radii.none,
      },
    },
  },
  MuiCard: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        borderRadius: radii.none,
        backgroundImage: 'none',
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: radii.sm,
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
      size: 'medium',
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: radii.none,
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.divider,
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.text.secondary,
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.main,
          borderWidth: 1,
        },
      }),
    },
  },
  MuiAppBar: {
    defaultProps: {
      elevation: 0,
      color: 'transparent',
    },
  },
  MuiToolbar: {
    styleOverrides: {
      root: {
        minHeight: 72,
      },
    },
  },
});
