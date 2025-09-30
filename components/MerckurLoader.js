import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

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
    background: #022133;
  }
</style>
</head>
<body>
  <div class="loader">Loading...</div>
</body>
</html>
`;

export default function MerckurLoader() {
  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: merckurLoader }}
        style={styles.webview}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022133',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
