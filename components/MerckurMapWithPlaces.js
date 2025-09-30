import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import MerckurBackground from './MerckurBackground';
import { popularMerckurPlaces } from './merckurPlacesData/popularMerckurPlaces';
import MapView, { Marker } from 'react-native-maps';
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
import Orientation from 'react-native-orientation-locker';
import { merckurCustomMapStyles } from './merckurPlacesData/merckurCustomMapStyle';
const { height } = require('react-native').Dimensions.get('window');

const MerckurMapWithPlaces = () => {
  const merckurnavigation = useNavigation();
  const [isVisibleCard, setIsVisibleCard] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const merckurFadeAnim = useRef(new Animated.Value(0)).current;
  const merckurSlideAnim = useRef(new Animated.Value(50)).current;

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();

      return () => Orientation.unlockAllOrientations();
    }, []),
  );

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

              <Text style={styles.merckurTitle}>MAP WITH PLACE</Text>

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
          <View style={styles.merckurSecretWrap}>
            <View style={styles.merckurSecretContainer}>
              <View
                style={{
                  width: '100%',
                }}
              >
                <Text style={styles.merckurCntTitle}>
                  Click on the pin and see the location on the map
                </Text>
                <Image
                  source={require('../assets/images/merckurcmarkmapscr.png')}
                  style={{}}
                />

                <Image
                  source={require('../assets/images/merckurinfimg.png')}
                  style={{
                    position: 'absolute',
                    bottom: -20,
                    right: -10,
                    width: 80,
                    height: 119,
                  }}
                />
              </View>
            </View>
          </View>

          <View style={[styles.mapContainer]}>
            <MapView
              userInterfaceStyle="dark"
              style={{ flex: 1 }}
              provider={Platform.OS === 'ios' ? 'google' : undefined}
              customMapStyle={merckurCustomMapStyles}
              initialRegion={{
                latitude: 52.520275,
                longitude: 13.424013,
                latitudeDelta: 0.03,
                longitudeDelta: 0.03,
              }}
            >
              {popularMerckurPlaces.map(marker => (
                <Marker
                  key={marker.merckurid}
                  coordinate={{
                    latitude: marker.merckurlat,
                    longitude: marker.merckurlon,
                  }}
                  onPress={() => {
                    setSelectedMarker(marker), setIsVisibleCard(true);
                  }}
                >
                  {Platform.OS === 'ios' ? (
                    <Image
                      source={require('../assets/images/merckurcmarker.png')}
                    />
                  ) : null}
                </Marker>
              ))}
            </MapView>
          </View>
          {isVisibleCard && (
            <View style={{ position: 'absolute', top: -15 }}>
              <MerckurPlaceCard place={selectedMarker} />
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setIsVisibleCard(false)}
                style={{ position: 'absolute', top: -15, right: 5 }}
              >
                <Image source={require('../assets/images/merckurcls.png')} />
              </TouchableOpacity>
            </View>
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
  merckurTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  mapContainer: {
    width: '100%',
    height: height * 0.52,
    borderRadius: 22,
    overflow: 'hidden',
    marginTop: 22,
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
  merckurSecretWrap: {
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 22,
    width: '100%',
  },
  merckurSecretContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#002636',
    borderRadius: 22,
    paddingTop: 24,
    paddingHorizontal: 26,
    paddingBottom: 20,
  },
  merckurCntTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 20,
    maxWidth: '80%',
  },
});

export default MerckurMapWithPlaces;
