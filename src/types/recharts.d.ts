import 'recharts';
import * as React from 'react';

declare module 'recharts' {
  // Extend or override types as needed
  export interface YAxisProps {
    label?: {
      value?: string;
      angle?: number;
      position?: 'insideLeft' | 'insideRight' | 'insideTop' | 'insideBottom';
      style?: React.CSSProperties;
    };
    tick?: {
      fontSize?: number;
    };
  }

  export interface XAxisProps {
    dataKey?: string;
    angle?: number;
    textAnchor?: string;
    height?: number;
    interval?: number | 'preserveStart' | 'preserveEnd' | 'preserveStartEnd';
    tick?: {
      fontSize?: number;
    };
  }

  export interface TooltipProps<TValue = any, TName = any> {
    active?: boolean;
    payload?: Array<{
      value: TValue;
      name: TName;
      dataKey: string;
      payload: any;
    }>;
    label?: string;
  }

  export interface ReferenceLineProps {
    y?: number;
    label?: {
      value?: string;
      position?: 'top' | 'bottom' | 'left' | 'right' | 'insideTop' | 'insideBottom' | 'insideLeft' | 'insideRight';
    };
    stroke?: string;
    strokeDasharray?: string;
  }

  export const XAxis: React.ComponentType<any>;
  export const YAxis: React.ComponentType<any>;
  export const CartesianGrid: React.ComponentType<any>;
  export const Tooltip: React.ComponentType<any>;
  export const BarChart: React.ComponentType<any>;
  export const Bar: React.ComponentType<any>;
  export const ResponsiveContainer: React.ComponentType<any>;
}
