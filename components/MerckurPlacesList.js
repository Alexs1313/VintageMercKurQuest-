import React, { useCallback, useEffect, useRef } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import MerckurBackground from './MerckurBackground';
import MerckurPlaceCard from './MerckurPlaceCrd';
import {
  Animated,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useMerckurStore } from './store/MerckurStore';
import { popularMerckurPlaces } from './merckurPlacesData/popularMerckurPlaces';

const { height } = require('react-native').Dimensions.get('window');

const MerckurPlacesList = ({ merckurPropsScreen }) => {
  const merckurnavigation = useNavigation();
  const { getMerckurLocation, merckurSavedList } = useMerckurStore();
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

  useFocusEffect(
    useCallback(() => {
      getMerckurLocation();
    }, []),
  );

  let merckurplaceslist;

  merckurPropsScreen === 'saved'
    ? (merckurplaceslist = merckurSavedList)
    : (merckurplaceslist = popularMerckurPlaces);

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
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  merckurnavigation.goBack();
                }}
              >
                <Image
                  source={require('../assets/images/merckurbackbtn.png')}
                />
              </TouchableOpacity>

              <Text style={styles.merckurTitle}>
                {merckurPropsScreen === 'saved'
                  ? 'SAVED PLACE'
                  : 'POPULAR PLACE'}
              </Text>

              <View
                style={{
                  boxShadow: '0px 5px 15px rgba(74, 74, 74, 0.69)',
                  borderRadius: 22,
                }}
              >
                {Platform.OS === 'ios' ? (
                  <Image
                    source={require('../assets/images/merckurheadlogo.png')}
                    style={{ width: 71, height: 71 }}
                  />
                ) : (
                  <Image
                    source={require('../assets/images/merckurandLogo.png')}
                    style={{ width: 71, height: 71, borderRadius: 20 }}
                  />
                )}
              </View>
            </View>
          </View>
        </Animated.View>
        <View style={{ alignItems: 'center' }}>
          {merckurPropsScreen === 'saved' ? (
            <>
              {merckurplaceslist.map(place => (
                <MerckurPlaceCard
                  key={place.merckurid}
                  place={place}
                  screen={'saved'}
                />
              ))}
            </>
          ) : (
            <>
              {merckurplaceslist.map(place => (
                <MerckurPlaceCard key={place.merckurid} place={place} />
              ))}
            </>
          )}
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
    fontSize: 16,
    fontWeight: '700',
  },
  merckurSubtitle: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    marginBottom: 13,
  },
  merckurheader: {
    width: '100%',
    paddingHorizontal: 18,
    paddingVertical: 23,
    alignItems: 'center',
    backgroundColor: '#002636',
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  merckurheaderWrap: {
    paddingBottom: 4,
    backgroundColor: '#fff',
    marginBottom: 40,
    borderRadius: 22,
  },
  merckurBtnsWrap: {
    paddingBottom: 10,
    backgroundColor: '#fff',
    marginBottom: 40,
    borderRadius: 22,
    width: '100%',
  },
  merckurBtnsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#002636',
    borderRadius: 22,
    gap: 14,
    paddingTop: 24,
    paddingHorizontal: 26,
  },
  merckurButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
  },
  merckurinfoBtn: {
    width: 127,
    height: 58,
    backgroundColor: '#ECB73E',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 27,
  },
});

export default MerckurPlacesList;
