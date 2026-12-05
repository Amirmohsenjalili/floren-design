import type { ColumnProps } from './types';
import type { ForwardRefRenderFunction } from 'react';

import { forwardRef } from 'react';
import MuiGrid from '@mui/material/Grid';

const ColumnComponent: ForwardRefRenderFunction<HTMLDivElement, ColumnProps> = (props, ref) => {
  const { children, ...rest } = props;
  return (
    <MuiGrid ref={ref} {...rest}>
      {children}
    </MuiGrid>
  );
};

export const Column = forwardRef<HTMLDivElement, ColumnProps>(ColumnComponent);
