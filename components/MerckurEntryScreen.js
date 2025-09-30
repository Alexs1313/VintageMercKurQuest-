import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import MerckurButton from './MerckurButton';
import { useNavigation } from '@react-navigation/native';

const MerckurEntryScreen = () => {
  const [merckurIndex, setMerckurIndex] = React.useState(0);
  const merckurnavigation = useNavigation();
  const merckurText1Anim = useRef(new Animated.Value(0)).current;
  const merckurText2Anim = useRef(new Animated.Value(0)).current;
  const merckurButtonAnim = useRef(new Animated.Value(0)).current;

  const runMerckurAnim = () => {
    merckurText1Anim.setValue(0);
    merckurText2Anim.setValue(0);
    merckurButtonAnim.setValue(0);

    Animated.stagger(300, [
      Animated.timing(merckurText1Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(merckurText2Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(merckurButtonAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    runMerckurAnim();
  }, []);

  const animatedStyle = anim => ({
    opacity: anim,
    transform: [
      {
        translateY: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [-30, 0],
        }),
      },
    ],
  });

  const merckurImages = [
    require('../assets/images/merckurback1.png'),
    require('../assets/images/merckurback2.png'),
    require('../assets/images/merckurback3.png'),
  ];

  const merckurBgColors = ['#022133', '#000F1E', '#003B47'];

  return (
    <View
      style={[
        styles.merckurcontainer,
        { backgroundColor: merckurBgColors[merckurIndex] },
      ]}
    >
      <ImageBackground
        style={styles.merckurbg}
        source={merckurImages[merckurIndex]}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
        >
          <View style={{ paddingHorizontal: 20 }}>
            <View>
              <Animated.Text
                style={[styles.merckurTitle, animatedStyle(merckurText1Anim)]}
              >
                {merckurIndex === 0
                  ? `Hi, I’m Karla, your retro guide to Germany!`
                  : merckurIndex === 1
                  ? `Map and 
secrets`
                  : 'Save your discoveries'}
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.merckurSubtitle,
                  animatedStyle(merckurText2Anim),
                ]}
              >
                {merckurIndex === 0
                  ? `Together we’ll find the most interesting places, discover old streets, and feel the atmosphere of real German history.
Get ready for an adventure!`
                  : merckurIndex === 1
                  ? `I have an interactive map on which I’ve marked the most interesting points — from legendary castles to quiet cafes.
And I’ll also share facts that only locals know!`
                  : `Liked a place? Add it to “Saved” and come back anytime.
Together we’ll collect your own collection of travels around Germany.`}
              </Animated.Text>
            </View>

            <Animated.View style={animatedStyle(merckurButtonAnim)}>
              <MerckurButton
                buttonPropsLabel={
                  merckurIndex === 0
                    ? `CONTINUE`
                    : merckurIndex === 1
                    ? `GO NEXT`
                    : 'LETS GO'
                }
                onButtonPress={() => {
                  merckurIndex === 2
                    ? merckurnavigation.navigate('MerckurHomeScreen')
                    : setMerckurIndex(merckurIndex + 1);
                  runMerckurAnim();
                }}
              />
            </Animated.View>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  merckurcontainer: {
    flex: 1,
    backgroundColor: '#022133',
  },
  merckurbg: {
    width: '100%',
    height: '80%',
    justifyContent: 'flex-end',
  },
  merckurTitle: {
    color: '#fff',
    fontSize: 24,
    marginBottom: 25,
    fontWeight: '900',
  },
  merckurSubtitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 37,
    fontWeight: '500',
  },
});

export default MerckurEntryScreen;
