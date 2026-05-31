import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const semanticColorScheme = {
  surface: {
    0: 'var(--color-surface-0)',
    50: 'var(--color-surface-50)',
    100: 'var(--color-surface-100)',
    200: 'var(--color-surface-200)',
    300: 'var(--color-surface-300)',
    400: 'var(--color-surface-400)',
    500: 'var(--color-surface-500)',
    600: 'var(--color-surface-600)',
    700: 'var(--color-surface-700)',
    800: 'var(--color-surface-800)',
    900: 'var(--color-surface-900)',
    950: 'var(--color-surface-950)'
  },
  primary: {
    color: 'var(--color-primary)',
    contrastColor: 'var(--color-primary-contrast)',
    hoverColor: 'var(--color-primary-hover)',
    activeColor: 'var(--color-primary-active)'
  },
  highlight: {
    background: 'var(--color-primary-soft)',
    focusBackground: 'var(--color-primary-soft-hover)',
    color: 'var(--color-primary-strong)',
    focusColor: 'var(--color-primary-strong)'
  },
  mask: {
    background: 'var(--color-overlay)',
    color: 'var(--color-text-strong)'
  },
  formField: {
    background: 'var(--color-surface)',
    disabledBackground: 'var(--color-surface-muted)',
    filledBackground: 'var(--color-surface-muted)',
    filledHoverBackground: 'var(--color-surface-hover)',
    filledFocusBackground: 'var(--color-surface)',
    borderColor: 'var(--color-border)',
    hoverBorderColor: 'var(--color-border-strong)',
    focusBorderColor: 'var(--color-focus-ring)',
    invalidBorderColor: 'var(--color-danger)',
    color: 'var(--color-text)',
    disabledColor: 'var(--color-text-muted)',
    placeholderColor: 'var(--color-text-muted)',
    invalidPlaceholderColor: 'var(--color-danger)',
    floatLabelColor: 'var(--color-text-muted)',
    floatLabelFocusColor: 'var(--color-primary)',
    floatLabelActiveColor: 'var(--color-text-muted)',
    floatLabelInvalidColor: 'var(--color-danger)',
    iconColor: 'var(--color-text-muted)',
    shadow: 'none'
  },
  text: {
    color: 'var(--color-text)',
    hoverColor: 'var(--color-text-strong)',
    mutedColor: 'var(--color-text-muted)',
    hoverMutedColor: 'var(--color-text)'
  },
  content: {
    background: 'var(--color-surface)',
    hoverBackground: 'var(--color-surface-hover)',
    borderColor: 'var(--color-border)',
    color: 'var(--color-text)',
    hoverColor: 'var(--color-text-strong)'
  },
  overlay: {
    select: {
      background: 'var(--color-surface-elevated)',
      borderColor: 'var(--color-border)',
      color: 'var(--color-text)'
    },
    popover: {
      background: 'var(--color-surface-elevated)',
      borderColor: 'var(--color-border)',
      color: 'var(--color-text)'
    },
    modal: {
      background: 'var(--color-surface-elevated)',
      borderColor: 'var(--color-border)',
      color: 'var(--color-text)'
    }
  }
};

export const PrimeNgSemanticPreset = definePreset(Aura, {
  semantic: {
    transitionDuration: 'var(--duration-normal)',
    borderRadius: {
      none: 'var(--radius-none)',
      xs: 'var(--radius-xs)',
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)'
    },
    focusRing: {
      width: '2px',
      style: 'solid',
      color: 'var(--color-focus-ring)',
      offset: '2px',
      shadow: 'none'
    },
    primary: {
      50: 'var(--color-primary-50)',
      100: 'var(--color-primary-100)',
      200: 'var(--color-primary-200)',
      300: 'var(--color-primary-300)',
      400: 'var(--color-primary-400)',
      500: 'var(--color-primary-500)',
      600: 'var(--color-primary-600)',
      700: 'var(--color-primary-700)',
      800: 'var(--color-primary-800)',
      900: 'var(--color-primary-900)',
      950: 'var(--color-primary-950)'
    },
    colorScheme: {
      light: semanticColorScheme,
      dark: semanticColorScheme
    }
  }
});
