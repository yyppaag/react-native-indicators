import React, { PureComponent } from 'react';
import { View, Animated, I18nManager, ViewStyle } from 'react-native';

import Indicator from '../indicator';
import styles from './styles';
import { AnimatedViewStyle, ColorSizeIndicatorProps, RenderComponentData } from '../../types';

const defaultProps = {
  animationDuration: 600,

  color: 'rgb(0, 0, 0)',
  size: 48,
};

export default class PacmanIndicator extends PureComponent<ColorSizeIndicatorProps> {
  static defaultProps = defaultProps;

  constructor(props: ColorSizeIndicatorProps) {
    super(props);

    this.renderComponent = this.renderComponent.bind(this);
  }

  renderBlock({ index, count, progress }: RenderComponentData) {
    let { size, color: backgroundColor } = { ...defaultProps, ...this.props };
    let isLast = index === count - 1;

    let translateX = progress.interpolate({
      inputRange: [0.5, 1],
      outputRange: [0, size / (I18nManager.isRTL? 4 : -4)],
      extrapolate: 'clamp',
    });

    let style: AnimatedViewStyle = {
      position: 'absolute',
      top: size / 2 - size / 16,
      left: size / 2 + size / 16 + (index - 2) * size / 4,
      width: size / 8,
      height: size / 8,
      borderRadius: size / 16,
      backgroundColor,
      transform: isLast?
        [{ translateX }, {
          scale: progress.interpolate({
            inputRange: [0, 0.5],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
        }]:
        [{ translateX }],
    };

    if (isLast) {
      style.opacity = progress.interpolate({
        inputRange: [0, 0.25],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      });
    }

    return (
      <Animated.View style={style} key={index} />
    );
  }

  renderComponent({ index, count, progress }: RenderComponentData) {
    if (index > 1) {
      return this.renderBlock({ index, count, progress });
    }

    let { size, color: backgroundColor } = { ...defaultProps, ...this.props };

    let hf = size / 2;
    let qr = size / 4;

    let pacmanStyle: AnimatedViewStyle = {
      position: 'absolute',
      top: qr,
      left: 0,

      width: hf,
      height: hf,

      transform: [{
        rotate: progress.interpolate({
          inputRange: [0, 0.67, 1],
          outputRange: (index ^ (I18nManager.isRTL? 1 : 0))?
            ['0deg',  '45deg', '0deg']:
            ['0deg', '-45deg', '0deg'],
          extrapolate: 'clamp',
        }),
      }],
    };

    let containerStyle: ViewStyle = {
      overflow: 'hidden',

      width: hf,
      height: qr,

      ...(index? {
        top: qr,
        borderBottomLeftRadius: qr,
        borderBottomRightRadius: qr,
      } : {
        borderTopLeftRadius: qr,
        borderTopRightRadius: qr,
      }),

      backgroundColor,
    };

    return (
      <Animated.View style={pacmanStyle} key={index}>
        <Animated.View style={containerStyle} />
      </Animated.View>
    );
  }

  render() {
    let { style, size, ...props } = { ...defaultProps, ...this.props };

    let indicatorStyle = {
      width: size * 1.25,
      height: size,
    };

    return (
      <View style={[styles.container, style]}>
        <Indicator
          style={indicatorStyle}
          renderComponent={this.renderComponent}
          {...props}
          count={5}
        />
      </View>
    );
  }
}
