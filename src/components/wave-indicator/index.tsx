import React, { PureComponent } from 'react';
import { View, Animated, Easing } from 'react-native';

import Indicator from '../indicator';
import styles from './styles';
import { AnimatedViewStyle, ColorSizeIndicatorProps, RenderComponentData } from '../../types';

const floatEpsilon = Math.pow(2, -23);

type WaveMode = 'fill' | 'outline';

interface WaveIndicatorProps extends ColorSizeIndicatorProps {
  waveFactor?: number;
  waveMode?: WaveMode;
}

const defaultProps = {
  animationEasing: Easing.out(Easing.ease),
  animationDuration: 1600,

  waveFactor: 0.54,
  waveMode: 'fill' as WaveMode,

  color: 'rgb(0, 0, 0)',
  count: 4,
  size: 40,
};

export default class WaveIndicator extends PureComponent<WaveIndicatorProps> {
  static defaultProps = defaultProps;

  constructor(props: WaveIndicatorProps) {
    super(props);

    this.renderComponent = this.renderComponent.bind(this);
  }

  renderComponent({ index, progress }: RenderComponentData) {
    let { size, color, waveFactor, waveMode } = { ...defaultProps, ...this.props };
    let fill = 'fill' === waveMode;

    let factor = Math.max(1 - Math.pow(waveFactor, index), floatEpsilon);

    let waveStyle: AnimatedViewStyle = {
      height: size,
      width: size,
      borderRadius: size / 2,
      borderWidth: fill? 0 : Math.floor(size / 20),

      transform: [{
        scale: progress.interpolate({
          inputRange: [factor, 1],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
      }],

      opacity: progress.interpolate({
        inputRange: [0, factor, 1],
        outputRange: [0, 1, 0],
      }),
    };

    if (fill) {
      waveStyle.backgroundColor = color;
    } else {
      waveStyle.borderColor = color;
    }

    return (
      <Animated.View style={styles.layer} key={index}>
        <Animated.View style={waveStyle} />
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
