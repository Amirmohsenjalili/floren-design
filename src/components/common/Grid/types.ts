import type { GridProps as MuiGridProps } from '@mui/material/Grid';

export type GridProps = Omit<MuiGridProps, 'container'>;
