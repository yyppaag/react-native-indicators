/**
 * Renders every indicator from the (locally-linked) package under the
 * React Native 0.77 JS runtime to confirm they mount and produce output.
 *
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import {
  BallIndicator,
  BarIndicator,
  DotIndicator,
  MaterialIndicator,
  PacmanIndicator,
  PulseIndicator,
  SkypeIndicator,
  UIActivityIndicator,
  WaveIndicator,
} from 'react-native-indicators';

const indicators = {
  BallIndicator,
  BarIndicator,
  DotIndicator,
  MaterialIndicator,
  PacmanIndicator,
  PulseIndicator,
  SkypeIndicator,
  UIActivityIndicator,
  WaveIndicator,
};

describe('react-native-indicators renders', () => {
  for (const [name, Indicator] of Object.entries(indicators)) {
    test(`${name} mounts and renders a view tree`, async () => {
      let renderer: ReactTestRenderer.ReactTestRenderer;
      await ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(<Indicator color="white" />);
      });
      const tree = renderer!.toJSON();
      expect(tree).toBeTruthy();
    });
  }
});
