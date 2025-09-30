import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

const MerckurButton = ({ buttonPropsLabel, onButtonPress }) => {
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onButtonPress}>
      <ImageBackground
        source={require('../assets/images/merckurbutton.png')}
        style={{
          width: 184,
          height: 94,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={styles.merckurButtonText}>{buttonPropsLabel}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  merckurButtonText: {
    fontFamily: 'Inter_18pt-Bold',
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default MerckurButton;
