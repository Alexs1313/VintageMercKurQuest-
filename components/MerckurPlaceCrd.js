import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMerckurStore } from './store/MerckurStore';
import { useCallback, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { height, width } = require('react-native').Dimensions.get('window');

const MerckurPlaceCard = ({ place, screen }) => {
  const merckurnavigation = useNavigation();
  const [toggleMerckurIcn, setToggleMerckurIcn] = useState(false);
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

  return (
    <View style={styles.merckurBtnsWrap}>
      <View style={styles.merckurBtnsContainer}>
        <Image
          source={place.merckurimg}
          style={{
            width: width * 0.35,
            height: height * 0.22,
            borderRadius: 22,
          }}
        />

        <View style={{}}>
          <Text style={styles.merckurSubtitle}>{place.mercurname}</Text>
          <Text style={styles.merckurDesc} numberOfLines={2}>
            {place.merckurdesr}
          </Text>

          {screen === 'saved' ? (
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
            >
              <TouchableOpacity
                style={[styles.merckurinfoBtn, { width: 105 }]}
                activeOpacity={0.7}
                onPress={() => {
                  merckurnavigation.navigate('MerckurCardDetails', place);
                }}
              >
                <Text style={styles.merckurButtonText}>Open more</Text>
              </TouchableOpacity>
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
                  <Image source={require('../assets/images/merckurlike.png')} />
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.merckurinfoBtn}
              activeOpacity={0.7}
              onPress={() => {
                merckurnavigation.navigate('MerckurCardDetails', place);
              }}
            >
              <Text style={styles.merckurButtonText}>Open more</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
  merckurlikeWrap: {
    width: 44,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  merckurSubtitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    maxWidth: width * 0.4,
    letterSpacing: 1,
  },
  merckurDesc: {
    color: 'rgba(255, 255, 255, 0.34)',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 20,
    maxWidth: width * 0.35,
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
    borderRadius: 22,
  },
  merckurBtnsWrap: {
    paddingBottom: 10,
    backgroundColor: '#fff',
    marginBottom: 11,
    borderRadius: 22,
    width: '100%',
  },
  merckurBtnsContainer: {
    backgroundColor: '#002636',
    borderRadius: 22,
    gap: 14,
    padding: 20,
    flexDirection: 'row',

    alignItems: 'center',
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

export default MerckurPlaceCard;
