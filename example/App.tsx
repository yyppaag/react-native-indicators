/**
 * react-native-indicators example
 *
 * @format
 */

import React from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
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

const BACKGROUND = '#01579B';

if (Platform.OS === 'android') {
  StatusBar.setBackgroundColor(BACKGROUND);
}

function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={BACKGROUND} />

      <View style={styles.row}>
        <View style={styles.flex}>
          <BallIndicator color="white" animationDuration={800} />
        </View>

        <View style={styles.flex}>
          <PulseIndicator color="white" />
        </View>

        <View style={styles.flex}>
          <SkypeIndicator color="white" />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.flex}>
          <WaveIndicator color="white" />
        </View>

        <View style={styles.flex}>
          <WaveIndicator color="white" waveMode="outline" />
        </View>

        <View style={styles.flex}>
          <WaveIndicator color="white" count={2} waveFactor={0.4} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.flex}>
          <UIActivityIndicator color="white" />
        </View>

        <View style={styles.flex}>
          <MaterialIndicator color="white" />
        </View>

        <View style={styles.flex}>
          <PacmanIndicator color="white" />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.flex}>
          <BarIndicator color="white" count={5} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.flex}>
          <DotIndicator count={3} color="white" animationDuration={800} />
        </View>

        <View style={styles.flex}>
          <DotIndicator
            style={styles.reverse}
            count={3}
            color="white"
            animationDuration={800}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
    padding: 20,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  reverse: {
    transform: [{rotate: '180deg'}],
  },
  flex: {
    flex: 1,
  },
});

export default App;
