import React, { PureComponent, ReactNode } from 'react';
import { Animated, Easing } from 'react-native';

import { IndicatorProps } from '../../types';

const defaultProps = {
  animationEasing: Easing.linear,
  animationDuration: 1200,
  hideAnimationDuration: 200,

  animating: true,
  interaction: true,
  hidesWhenStopped: true,

  count: 1,
};

interface IndicatorState {
  progress: Animated.Value;
  hideAnimation: Animated.Value;
}

export default class Indicator extends PureComponent<IndicatorProps, IndicatorState> {
  static defaultProps = defaultProps;

  /*
   *  0 -> 1
   *    | startAnimation
   *    | resumeAnimation
   *
   *  1 -> -1
   *    | stopAnimation
   *
   * -1 -> 0
   *    | saveAnimation
   */
  animationState = 0;

  savedValue = 0;

  constructor(props: IndicatorProps) {
    super(props);

    let { animating } = this.props;

    this.state = {
      progress: new Animated.Value(0),
      hideAnimation: new Animated.Value(animating? 1 : 0),
    };

    this.renderComponent = this.renderComponent.bind(this);
  }

  componentDidMount() {
    let { animating } = this.props;

    if (animating) {
      this.startAnimation();
    }
  }

  componentDidUpdate(prevProps: IndicatorProps) {
    let { animating } = this.props;

    if (animating && !prevProps.animating) {
      this.resumeAnimation();
    }

    if (!animating && prevProps.animating) {
      this.stopAnimation();
    }

    if (animating !== prevProps.animating) {
      let { hideAnimation } = this.state;
      let { hideAnimationDuration: duration } = this.props;

      Animated
        .timing(hideAnimation, { toValue: animating? 1 : 0, duration, useNativeDriver: true })
        .start();
    }
  }

  startAnimation() {
    let { progress } = this.state;
    let { interaction, animationEasing, animationDuration } = { ...defaultProps, ...this.props };

    if (0 !== this.animationState) {
      return;
    }

    let animation = Animated
      .timing(progress, {
        duration: animationDuration,
        easing: animationEasing,
        useNativeDriver: true,
        isInteraction: interaction,
        toValue: 1,
      });

    Animated
      .loop(animation)
      .start();

    this.animationState = 1;
  }

  stopAnimation() {
    let { progress } = this.state;

    if (1 !== this.animationState) {
      return;
    }

    let listener = progress
      .addListener(({ value }) => {
        progress.removeListener(listener);
        progress.stopAnimation(() => this.saveAnimation(value));
      });

    this.animationState = -1;
  }

  saveAnimation(value: number) {
    let { animating } = this.props;

    this.savedValue = value;
    this.animationState = 0;

    if (animating) {
      this.resumeAnimation();
    }
  }

  resumeAnimation() {
    let { progress } = this.state;
    let { interaction, animationDuration } = { ...defaultProps, ...this.props };

    if (0 !== this.animationState) {
      return;
    }

    Animated
      .timing(progress, {
        useNativeDriver: true,
        isInteraction: interaction,
        duration: (1 - this.savedValue) * animationDuration,
        toValue: 1,
      })
      .start(({ finished }) => {
        if (finished) {
          progress.setValue(0);

          this.animationState = 0;
          this.startAnimation();
        }
      });

    this.savedValue = 0;
    this.animationState = 1;
  }

  renderComponent(item: unknown, index: number): ReactNode {
    let { progress } = this.state;
    let { renderComponent, count } = { ...defaultProps, ...this.props };

    if ('function' === typeof renderComponent) {
      return renderComponent({ index, count, progress });
    }

    return null;
  }

  render() {
    let { hideAnimation } = this.state;
    let { count, hidesWhenStopped, style, ...props } = { ...defaultProps, ...this.props };

    return (
      <Animated.View
        style={hidesWhenStopped? [style, { opacity: hideAnimation }] : style}
        {...props}
      >
        {Array.from(new Array(count), this.renderComponent)}
      </Animated.View>
    );
  }
}
