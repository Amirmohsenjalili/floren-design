import type { GridProps as MuiGridProps } from '@mui/material/Grid';

export type ColumnProps = Omit<MuiGridProps, 'container'>;
