import { ReactNode } from 'react';
import { Animated, StyleProp, ViewProps, ViewStyle } from 'react-native';

/* A view style whose values may be plain or Animated (interpolations, values). */
export type AnimatedViewStyle = Animated.WithAnimatedValue<ViewStyle>;

/* Data passed to every `renderComponent` callback by the base Indicator. */
export interface RenderComponentData {
  index: number;
  count: number;
  progress: Animated.Value;
}

/* Props shared by the base Indicator and every concrete indicator. */
export interface IndicatorProps extends ViewProps {
  /* Animation easing function. */
  animationEasing?: (value: number) => number;

  /* Animation duration in milliseconds. */
  animationDuration?: number;

  /* Show/hide transition duration in milliseconds. */
  hideAnimationDuration?: number;

  /* Toggles the animation. */
  animating?: boolean;

  /* Whether the animation registers as an interaction. */
  interaction?: boolean;

  /* Hide the indicator while it is not animating. */
  hidesWhenStopped?: boolean;

  /* Number of rendered child components. */
  count?: number;

  /* Renders a single child for the given index. */
  renderComponent?: (data: RenderComponentData) => ReactNode;

  style?: StyleProp<ViewStyle>;
}

/* Common props for the color/size based indicators. */
export interface ColorSizeIndicatorProps extends Omit<IndicatorProps, 'renderComponent'> {
  /* Component color. */
  color?: string;

  /* Base component size. */
  size?: number;
}
