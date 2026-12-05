import type { GridProps } from './types';
import type { ForwardRefRenderFunction } from 'react';

import MuiGrid from '@mui/material/Grid';
import { forwardRef } from 'react';

const GridComponent: ForwardRefRenderFunction<HTMLDivElement, GridProps> = (props, ref) => {
  const { children, ...rest } = props;
  return (
    <MuiGrid ref={ref} container={true} {...rest}>
      {children}
    </MuiGrid>
  );
};

export const Grid = forwardRef<HTMLDivElement, GridProps>(GridComponent);
