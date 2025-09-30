import React, { useEffect, useRef } from 'react';
import {
  Alert,
  Animated,
  Image,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MerckurBackground from './MerckurBackground';
import WebView from 'react-native-webview';

const { height } = require('react-native').Dimensions.get('window');

const merckurLoader = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=0.7"/>
<title>Loader</title>
<link rel="stylesheet" href="https://codepen.io/seagullcodepen/pen/EGJVxB.css">
<link rel="stylesheet" href="https://codepen.io/seagullcodepen/pen/xmeGNv.css">
<style>
  .loader {
    font-family: "Lucida Console", Monaco, monospace;
    font-weight: bold;
    color: #fff;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    font-size: 2em;
    clip-path: inset(0 100% 0 0);
    animation: loaderReveal 2s steps(10,start) infinite;
  }
  @keyframes loaderReveal {
    0% { clip-path: inset(0 100% 0 0);}
    100% { clip-path: inset(0 0% 0 0);}
  }
  body, html {
    height: 100%;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
  <div class="loader">Loading...</div>
</body>
</html>
`;

const merckursecrets = [
  `Berlin has the Ampelmännchen traffic light, which appeared in the GDR and became an iconic symbol of the city.`,
  `Munich's Hofbräuhaus beer hall has been operating since 1589 and has hardly changed its interior.`,
  `Hamburg's Reeperbahn was once the center of ship rope workshops.`,
  `Dresden has a preserved tram from the 1920s, which still runs on holidays.`,
  `The Café Glockenspiel in Munich has the best view of a mechanical glockenspiel.`,
  `Cologne has a pub that keeps beer recipes from 1904.`,
  `Berlin's Kino International cinema still shows films from film.`,
  `Alexanderplatz has preserved neon signs from the 70s.`,
  `Leipzig has a train station that combines Art Deco and Art Nouveau styles.`,
  `In Frankfurt, there is an elevator built in the 1950s with a wooden cabin.`,
  `In Hamburg, there are old warehouses in HafenCity that still smell of coffee.`,
  `In Munich, there is a bar where all the music is played from vinyl records.`,
  `In Berlin, there is a spy museum with original devices from the 60s.`,
  `In Leipzig, you can find a photo booth that has been operating since the 80s.`,
  `In Hamburg, there is an underground tunnel under the Elbe with art deco mosaics.`,
  `In Nuremberg, there is a shop that sells only retro toys.`,
  `In Stuttgart, there is a cafe that serves coffee in 50s dishes.`,
  `In Bremen, there is an art deco hall of mirrors hidden in a hotel.`,
  `In Berlin, there is an underground bar in an old bomb shelter.`,
  `In Düsseldorf you can find a hairdresser with a 60s interior.`,
  `In Munich there is a kiosk selling newspapers from all over the world, opened in the 1960s.`,
  `In Hamburg on the Reeperbahn, the stage where The Beatles performed has been preserved.`,
  `In Berlin there is a cafe with old radio receivers.`,
  `In Leipzig you can find a telephone booth converted into a library.`,
  `In Frankfurt there is a 50s building with a completely preserved interior.`,
  `In Munich there is a cinema where an organ plays before the screenings.`,
  `In Berlin there is a café in a former tram.`,
  `In Hamburg you can visit a bar with neon signs from the 70s.`,
  `In Dresden there is a restaurant in an old tram depot.`,
  `In Bonn there is a museum of beatniks and 60s culture.`,
  `In Cologne, you can find a cafe with furniture from the 30s.`,
  `In Hamburg, there is a hotel where each room is decorated in the style of a certain decade.`,
  `In Berlin, there is an old photo studio with original cameras.`,
  `In Munich, there is a railway bar in an old carriage.`,
  `In Hamburg, there is a restaurant that is stylized as a 1920s port.`,
  `In Berlin, there is a pub with lamps made from beer bottles from the 70s.`,
  `In Düsseldorf, there is a vintage tableware store that looks like a museum.`,
  `In Stuttgart, there is a subway station with a 60s design.`,
  `In Bremen, there is a bookstore in a former cinema.`,
  `In Berlin, there is a record store with a 70s-style basement.`,
  `In Munich, there is a hotel where old movie posters hang on the walls.`,
  `In Hamburg, there is a café in a former shipping container.`,
  `In Leipzig, there is a bowling alley from the 1960s.`,
  `In Frankfurt, there is a pub that has been open since 1884 without any changes in design.`,
  `In Berlin, you can find a café with a magnificent Soviet chandelier.`,
  `In Cologne, there is a shop that sells only old postcards.`,
  `In Dresden, there is a café with furniture salvaged from old cinemas.`,
  `In Hamburg, there is a neon museum, which collects hundreds of old signs.`,
  `In Berlin, there is a pub in a former GDR office.`,
  `In Munich, you can find a café with vintage slot machines.`,
];

const MerckurFactsAndSecretsScreen = () => {
  const merckurnavigation = useNavigation();
  const [showMerckurFacts, setShowMerckurFacts] = React.useState(false);
  const [merckurFactIndex, setMerckurFactIndex] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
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

  const handleNextFact = () => {
    if (merckurFactIndex < merckursecrets.length - 1) {
      setMerckurFactIndex(merckurFactIndex + 1);
    } else {
      setMerckurFactIndex(0);
    }
  };

  const shareMerckurFact = async () => {
    try {
      await Share.share({
        message: merckursecrets[merckurFactIndex],
      });
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <MerckurBackground>
      {isLoading ? (
        <>
          <WebView
            originWhitelist={['*']}
            source={{ html: merckurLoader }}
            style={{ flex: 1, backgroundColor: 'transparent' }}
            scrollEnabled={false}
          />
        </>
      ) : (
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

                <Text style={styles.merckurTitle}>FACTS & SECRETS</Text>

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
          {showMerckurFacts ? (
            <View style={{ alignItems: 'center' }}>
              <View style={styles.merckurSecretWrap}>
                <View style={styles.merckurSecretContainer}>
                  <Text
                    style={styles.merckurCntTitle}
                  >{`Oh, friend, keep the secret fresh!`}</Text>

                  <View style={styles.merckurFactsCnt}>
                    <Text style={styles.merckurFactsText}>
                      {merckursecrets[merckurFactIndex]}
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <View>
                      <TouchableOpacity
                        style={styles.merckurinfoBtn}
                        activeOpacity={0.7}
                        onPress={handleNextFact}
                      >
                        <Text style={styles.merckurButtonText}>
                          Next secret
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.merckurshrBtn}
                        activeOpacity={0.7}
                        onPress={shareMerckurFact}
                      >
                        <Text style={styles.merckurButtonText}>Share</Text>
                      </TouchableOpacity>
                    </View>

                    <Image
                      source={require('../assets/images/merckurinfimg.png')}
                      style={{ position: 'absolute', bottom: 0, right: -35 }}
                    />
                  </View>
                </View>
              </View>
            </View>
          ) : (
            <>
              <View style={{ alignItems: 'center' }}>
                <View style={styles.merckurBtnsWrap}>
                  <View style={styles.merckurBtnsContainer}>
                    <Text
                      style={styles.merckurSubtitle}
                    >{`Hey, buddy! It's me again, Karla.
You know, Germany is not just about castles and beer. There are so many strange and fascinating stories hidden here that you can't even imagine!`}</Text>

                    <View style={{ marginBottom: 30 }}>
                      <TouchableOpacity
                        style={[styles.merckurinfoBtn, { marginTop: 0 }]}
                        activeOpacity={0.7}
                        onPress={() => {
                          setIsLoading(true);
                          setTimeout(() => {
                            setIsLoading(false);
                            setShowMerckurFacts(true);
                          }, 4000);
                        }}
                      >
                        <Text style={styles.merckurButtonText}>
                          Yes! I want to!
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ alignSelf: 'center', top: -10 }}>
                <Image
                  source={require('../assets/images/merckursecrets.png')}
                />
              </View>
            </>
          )}
        </View>
      )}
    </MerckurBackground>
  );
};

const styles = StyleSheet.create({
  merckurcontainer: {
    paddingTop: height * 0.06,
    padding: 23,
    paddingBottom: 0,
    flex: 1,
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
    borderRadius: 22,
    width: '100%',
  },
  merckurBtnsContainer: {
    justifyContent: 'center',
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
    width: 156,
    height: 58,
    backgroundColor: '#ECB73E',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 27,
    boxShadow: '0px 0px 25px rgba(236, 183, 62, 1)',
    borderWidth: 1,
    borderColor: '#000',
    marginTop: 130,
  },
  merckurshrBtn: {
    width: 98,
    height: 58,
    backgroundColor: '#ECB73E',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 27,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 20,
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
    gap: 14,
    paddingTop: 24,
    paddingHorizontal: 26,
  },
  merckurCntTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 20,
  },
  merckurFactsCnt: {
    width: '100%',
    backgroundColor: 'rgba(0, 69, 98, 0.25)',
    borderRadius: 33,
    borderWidth: 1,
    borderColor: '#fff',
    boxShadow: '0px 0px 25px rgba(236, 183, 62, 1)',
    paddingVertical: 30,
    paddingHorizontal: 36,
  },
  merckurFactsText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default MerckurFactsAndSecretsScreen;
