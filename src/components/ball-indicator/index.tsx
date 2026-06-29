import React, { PureComponent } from 'react';
import { View, Animated } from 'react-native';

import Indicator from '../indicator';
import styles from './styles';
import { AnimatedViewStyle, ColorSizeIndicatorProps, RenderComponentData } from '../../types';

const defaultProps = {
  color: 'rgb(0, 0, 0)',
  count: 8,
  size: 40,
};

export default class BallIndicator extends PureComponent<ColorSizeIndicatorProps> {
  static defaultProps = defaultProps;

  constructor(props: ColorSizeIndicatorProps) {
    super(props);

    this.renderComponent = this.renderComponent.bind(this);
  }

  renderComponent({ index, count, progress }: RenderComponentData) {
    let { size, color: backgroundColor } = { ...defaultProps, ...this.props };
    let angle = index * 360 / count;

    let layerStyle: AnimatedViewStyle = {
      transform: [{
        rotate: angle + 'deg',
      }],
    };

    let inputRange = Array
      .from(new Array(count + 1), (item, index) => (
        index / count
      ));

    let outputRange = Array
      .from(new Array(count), (item, index) => (
        1.2 - 0.5 * index / (count - 1)
      ));

    for (let j = 0; j < index; j++) {
      outputRange.unshift(outputRange.pop()!);
    }

    outputRange.unshift(...outputRange.slice(-1));

    let ballStyle: AnimatedViewStyle = {
      margin: size / 20,
      backgroundColor,
      width: size / 5,
      height: size / 5,
      borderRadius: size / 10,
      transform: [{
        scale: progress
          .interpolate({ inputRange, outputRange }),
      }],
    };

    return (
      <Animated.View style={[styles.layer, layerStyle]} key={index}>
        <Animated.View style={ballStyle} />
      </Animated.View>
    );
  }

  render() {
    let { style, size: width, size: height, ...props } = this.props;

    return (
      <View style={[styles.container, style]}>
        <Indicator
          style={{ width, height }}
          renderComponent={this.renderComponent}
          {...props}
        />
      </View>
    );
  }
}
