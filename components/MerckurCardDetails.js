import React, { useCallback, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import MerckurBackground from './MerckurBackground';
import { useMerckurStore } from './store/MerckurStore';
import {
  Alert,
  Image,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MapView, { Marker } from 'react-native-maps';
import { merckurCustomMapStyles } from './merckurPlacesData/merckurCustomMapStyle';

const { height } = require('react-native').Dimensions.get('window');

const MerckurCardDetails = ({ route }) => {
  const merckurnavigation = useNavigation();
  const place = route.params;
  const [toggleMerckurIcn, setToggleMerckurIcn] = useState(false);
  const [isOpenedMerckurMap, setIsOpenedMerckurMap] = useState(false);
  const { saveMerckurLocation, getMerckurLocation, delMerckurLocation } =
    useMerckurStore();

  useFocusEffect(
    useCallback(() => {
      renderMerckurLocations(place);
      getMerckurLocation();
    }, []),
  );

  const toggleMerckurSaved = selectedPlace => {
    if (toggleMerckurIcn)
      delMerckurLocation(selectedPlace), setToggleMerckurIcn(false);
    else saveMerckurLocation(selectedPlace), setToggleMerckurIcn(true);
  };

  const renderMerckurLocations = async item => {
    const jsonValue = await AsyncStorage.getItem('merckur_saved_locations');
    const favoritesList = JSON.parse(jsonValue);

    if (favoritesList != null) {
      let data = favoritesList.find(fav => fav.merckurid === item.merckurid);

      return data == null
        ? setToggleMerckurIcn(false)
        : setToggleMerckurIcn(true);
    }
  };

  const shareMerckurPlaceDetails = async () => {
    try {
      await Share.share({
        message: `${place.mercurname}
${place.merckurlat}, ${place.merckurlon}
${place.mercurdesr}

        `,
      });
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <MerckurBackground>
      <View style={styles.merckurcontainer}>
        <View style={styles.merckurheaderWrap}>
          <View style={styles.merckurheader}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                merckurnavigation.goBack();
              }}
            >
              <Image source={require('../assets/images/merckurbackbtn.png')} />
            </TouchableOpacity>

            <Text style={styles.merckurTitle}>POPULAR PLACE</Text>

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
        <View style={{ alignItems: 'center' }}>
          <View style={styles.merckurBtnsWrap}>
            <View style={styles.merckurBtnsContainer}>
              <View activeOpacity={0.7} style={{ width: '100%' }}>
                <Image
                  source={place.merckurimg}
                  style={{
                    width: '100%',
                    height: height * 0.22,
                    borderRadius: 22,
                    marginBottom: 12,
                  }}
                />
                <TouchableOpacity
                  onPress={() => toggleMerckurSaved(place)}
                  activeOpacity={0.7}
                  style={[
                    styles.merckurlikeWrap,
                    toggleMerckurIcn && {
                      backgroundColor: '#002636',
                      borderColor: '#fff',
                    },
                  ]}
                >
                  {toggleMerckurIcn ? (
                    <Image
                      source={require('../assets/images/merckurliked.png')}
                    />
                  ) : (
                    <Image
                      source={require('../assets/images/merckurlike.png')}
                    />
                  )}
                </TouchableOpacity>
              </View>
              <View style={{ flex: 1, width: '100%' }}>
                <Text style={styles.merckurSubtitle}>{place.mercurname}</Text>

                <View
                  style={{
                    flexDirection: 'row',
                    gap: 9,
                    marginBottom: 20,
                    alignItems: 'center',
                  }}
                >
                  <View style={styles.merckurCoordCnt}>
                    <Image
                      source={require('../assets/images/merckurcoord.png')}
                    />
                  </View>
                  <Text style={styles.merckurCoordTxt}>
                    {place.merckurlat},
                  </Text>
                  <Text style={styles.merckurCoordTxt}>{place.merckurlon}</Text>
                </View>

                {isOpenedMerckurMap ? (
                  <View style={styles.merckurMapWrapper}>
                    <MapView
                      userInterfaceStyle="dark"
                      style={{ flex: 1 }}
                      provider={Platform.OS === 'ios' ? 'google' : undefined}
                      customMapStyle={merckurCustomMapStyles}
                      initialRegion={{
                        latitude: place.merckurlat,
                        longitude: place.merckurlon,
                        latitudeDelta: 0.02,
                        longitudeDelta: 0.02,
                      }}
                    >
                      <Marker
                        coordinate={{
                          latitude: place.merckurlat,
                          longitude: place.merckurlon,
                        }}
                      >
                        {Platform.OS === 'ios' ? (
                          <Image
                            source={require('../assets/images/merckurcmarker.png')}
                          />
                        ) : null}
                      </Marker>
                    </MapView>
                  </View>
                ) : (
                  <Text style={styles.merckurDesc}>{place.merckurdesr}</Text>
                )}

                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 20,
                    justifyContent: 'space-between',
                  }}
                >
                  <TouchableOpacity
                    style={styles.merckurinfoBtn}
                    activeOpacity={0.7}
                    onPress={() => {
                      setIsOpenedMerckurMap(!isOpenedMerckurMap);
                    }}
                  >
                    <Text style={styles.merckurButtonText}>
                      {isOpenedMerckurMap ? 'Close map' : 'Open map'}
                    </Text>
                  </TouchableOpacity>
                  {!isOpenedMerckurMap && (
                    <TouchableOpacity
                      style={styles.merckurinfoBtn}
                      activeOpacity={0.7}
                      onPress={() => {
                        shareMerckurPlaceDetails();
                      }}
                    >
                      <Text style={styles.merckurButtonText}>Share place</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          </View>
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
  merckurDesc: {
    color: 'rgba(255, 255, 255, 0.34)',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 20,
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
    paddingBottom: 20,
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
  merckurlikeWrap: {
    width: 44,
    height: 44,
    backgroundColor: '#fff',
    position: 'absolute',
    top: 15,
    right: 15,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  merckurCoordCnt: {
    width: 36,
    height: 36,
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  merckurCoordTxt: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  merckurMapWrapper: {
    borderRadius: 22,
    overflow: 'hidden',
    width: '100%',
    height: 156,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#fff',
  },
});

export default MerckurCardDetails;
