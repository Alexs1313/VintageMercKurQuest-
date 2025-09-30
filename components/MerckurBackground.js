import { ImageBackground, ScrollView } from 'react-native';

const MerckurBackground = ({ children }) => {
  return (
    <ImageBackground
      source={require('../assets/images/merckurbackapp.png')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {children}
      </ScrollView>
    </ImageBackground>
  );
};

export default MerckurBackground;
