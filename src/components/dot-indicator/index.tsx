import React, { PureComponent } from 'react';
import { Animated, Easing } from 'react-native';

import Indicator from '../indicator';
import styles from './styles';
import { AnimatedViewStyle, ColorSizeIndicatorProps, RenderComponentData } from '../../types';

const defaultProps = {
  animationEasing: Easing.inOut(Easing.ease),

  color: 'rgb(0, 0, 0)',
  count: 4,
  size: 16,
};

export default class DotIndicator extends PureComponent<ColorSizeIndicatorProps> {
  static defaultProps = defaultProps;

  constructor(props: ColorSizeIndicatorProps) {
    super(props);

    this.renderComponent = this.renderComponent.bind(this);
  }

  renderComponent({ index, count, progress }: RenderComponentData) {
    let { size, color: backgroundColor } = { ...defaultProps, ...this.props };

    let style: AnimatedViewStyle = {
      width: size,
      height: size,
      margin: size / 2,
      borderRadius: size / 2,
      backgroundColor,
      transform: [{
        scale: progress.interpolate({
          inputRange: [
            0.0,
            (index + 0.5) / (count + 1),
            (index + 1.0) / (count + 1),
            (index + 1.5) / (count + 1),
            1.0,
          ],
          outputRange: [
            1.0,
            1.36,
            1.56,
            1.06,
            1.0,
          ],
        }),
      }],
    };

    return (
      <Animated.View style={style} key={index} />
    );
  }

  render() {
    let { style, ...props } = this.props;

    return (
      <Indicator
        style={[styles.container, style]}
        renderComponent={this.renderComponent}
        {...props}
      />
    );
  }
}
