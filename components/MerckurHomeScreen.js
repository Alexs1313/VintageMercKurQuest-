import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import MerckurButton from './MerckurButton';
import { useNavigation } from '@react-navigation/native';
import MerckurBackground from './MerckurBackground';
const { height } = require('react-native').Dimensions.get('window');

const MerckurHomeScreen = () => {
  const merckurnavigation = useNavigation();
  const merckurFadeAnim = useRef(new Animated.Value(0)).current;
  const merckurSlideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    runMerckurAnim();
  }, []);

  const runMerckurAnim = () => {
    merckurFadeAnim.setValue(0);
    merckurSlideAnim.setValue(50);

    Animated.parallel([
      Animated.timing(merckurFadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(merckurSlideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <MerckurBackground>
      <View style={styles.merckurcontainer}>
        <Animated.View
          style={{
            opacity: merckurFadeAnim,
            transform: [{ translateY: merckurSlideAnim }],
          }}
        >
          <View style={styles.merckurheaderWrap}>
            <View style={styles.merckurheader}>
              <View
                style={{
                  boxShadow: '0px 5px 15px rgba(74, 74, 74, 0.69)',
                  borderRadius: 22,
                }}
              >
                {Platform.OS === 'ios' ? (
                  <Image
                    source={require('../assets/images/merckurheadlogo.png')}
                  />
                ) : (
                  <Image
                    source={require('../assets/images/merckurandLogo.png')}
                    style={{ width: 117, height: 117, borderRadius: 22 }}
                  />
                )}
              </View>
              <Image
                source={require('../assets/images/merckurheadwm.png')}
                style={{ top: 21 }}
              />
              <TouchableOpacity
                style={styles.merckurinfoBtn}
                activeOpacity={0.7}
                onPress={() => {
                  merckurnavigation.navigate('MerckurInformationScreen');
                }}
              >
                <Image
                  source={require('../assets/images/merckurheadinf.png')}
                />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        <View style={{}}>
          <Animated.View
            style={{
              alignItems: 'center',
              opacity: merckurFadeAnim,
              transform: [{ translateY: merckurSlideAnim }],
            }}
          >
            <View style={styles.merckurBtnsWrap}>
              <View style={styles.merckurBtnsContainer}>
                <View
                  style={{
                    boxShadow: '0px 2px 18px rgba(236, 183, 62, 1)',
                    borderRadius: 22,
                  }}
                >
                  <MerckurButton
                    buttonPropsLabel={'Popular Places'}
                    onButtonPress={() => {
                      merckurnavigation.navigate('MerckurPopularPlacesScreen');
                    }}
                  />
                </View>

                <MerckurButton
                  buttonPropsLabel={'Saved Places'}
                  onButtonPress={() => {
                    merckurnavigation.navigate('MerckurSavedScreens');
                  }}
                />
                <MerckurButton
                  buttonPropsLabel={'Map with place'}
                  onButtonPress={() => {
                    merckurnavigation.navigate('MerckurMapWithPlaces');
                  }}
                />
                <MerckurButton
                  buttonPropsLabel={'Facts and secrets'}
                  onButtonPress={() => {
                    merckurnavigation.navigate('MerckurFactsAndSecretsScreen');
                  }}
                />
              </View>
            </View>
          </Animated.View>
        </View>
      </View>
    </MerckurBackground>
  );
};

const styles = StyleSheet.create({
  merckurcontainer: {
    paddingTop: height * 0.06,
    padding: 23,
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
  merckurheader: {
    width: '100%',
    height: 200,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#002636',
    borderRadius: 22,
    flexDirection: 'row',
    paddingHorizontal: 18,
  },
  merckurheaderWrap: {
    paddingBottom: 4,
    backgroundColor: '#fff',
    marginBottom: 40,
    borderRadius: 22,
  },
  merckurinfoBtn: {
    width: 62,
    height: 62,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  merckurBtnsWrap: {
    paddingBottom: 10,
    backgroundColor: '#fff',
    marginBottom: 40,
    borderRadius: 22,
    width: '80%',
  },
  merckurBtnsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#002636',
    borderRadius: 22,
    gap: 14,
    paddingTop: 50,
    padding: 20,
  },
});

export default MerckurHomeScreen;
