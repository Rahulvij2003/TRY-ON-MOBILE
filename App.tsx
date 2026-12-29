import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator, Alert, BackHandler, KeyboardAvoidingView, Linking, Platform, Pressable, StatusBar, StyleSheet, Text, View,
} from 'react-native';
import { NavigationBar } from '@zoontek/react-native-navigation-bar';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import type { WebViewMessageEvent } from 'react-native-webview';
import { PAGE_SCRIPT, parseMessage } from './src/bridge';
import { START_PATH, WEB_URL } from './src/config';
import { isExternal, isSameSite } from './src/links';
import { saveFile } from './src/saveFile';

const openOutside = (url: string) => {
  if (isExternal(url)) Linking.openURL(url).catch(() => Alert.alert('Try Karo', 'No app on this phone can open that link.'));
};

const save = (source: Parameters<typeof saveFile>[0]) =>
  saveFile(source).catch(() => Alert.alert('Try Karo', 'The file could not be saved. Please try again.'));

export default function App() {
  return (
    <SafeAreaProvider>
      <Site />
    </SafeAreaProvider>
  );
}

function Site() {
  const web = useRef<WebView>(null);
  const canGoBack = useRef(false);
  const [attempt, setAttempt] = useState(0); // a new number makes a fresh WebView
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false); // the page's locked try-on mode
  const [tabs, setTabs] = useState(false); // the page shows its bottom tabs
  const insets = useSafeAreaInsets();

  // With tabs, the page reaches the bottom edge and the tabs keep this much clear below them. The iPhone's
  // home line is thin, so its tabs can sit lower; Android's buttons need the whole height.
  const underTabs = Platform.OS === 'ios' ? Math.max(0, insets.bottom - 16) : insets.bottom;
  useEffect(() => {
    if (tabs) web.current?.injectJavaScript(`document.documentElement.style.setProperty('--tk-b','${underTabs}px');true;`);
  }, [tabs, underTabs]);

  const restart = useCallback(() => {
    canGoBack.current = false;
    setFullscreen(false);
    setTabs(false);
    setFailed(false);
    setLoading(true);
    setAttempt((n) => n + 1);
  }, []);

  // Android back button: previous page. In locked try-on mode it does nothing; staff leave with the passcode.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (fullscreen) return true;
      if (failed || !canGoBack.current) return false;
      web.current?.goBack();
      return true;
    });
    return () => sub.remove();
  }, [fullscreen, failed]);

  const onMessage = ({ nativeEvent }: WebViewMessageEvent) => {
    if (!isSameSite(nativeEvent.url, WEB_URL)) return;
    const message = parseMessage(nativeEvent.data);
    if (!message) return;
    if (message.type === 'fullscreen') setFullscreen(message.on);
    else if (message.type === 'tabs') setTabs(message.on);
    else if (message.type === 'adminBlocked') Alert.alert('Try Karo', 'The admin panel is only on the website. This app is for shops and customers.');
    else if (message.type === 'downloadFailed') Alert.alert('Try Karo', 'The file could not be saved. Please try again.');
    else save(message);
  };

  if (!WEB_URL) {
    return <Notice title="Website address missing" text="Set PRODUCTION_URL in src/config.ts, then build the app again." />;
  }

  return (
    <SafeAreaView style={styles.page} edges={tabs && !failed ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" hidden={fullscreen} />
      <NavigationBar barStyle="dark-content" hidden={fullscreen} />
      {/* iOS moves the page above the keyboard by itself. */}
      <KeyboardAvoidingView style={styles.page} behavior="padding" enabled={Platform.OS === 'android'}>
        <WebView
          key={attempt}
          ref={web}
          source={{ uri: WEB_URL + START_PATH }}
          style={styles.page}
          // Links
          originWhitelist={['*']}
          onShouldStartLoadWithRequest={({ url, isTopFrame }) => {
            if (isTopFrame === false || isSameSite(url, WEB_URL) || url.startsWith('about:')) return true;
            openOutside(url);
            return false;
          }}
          onOpenWindow={({ nativeEvent }) => openOutside(nativeEvent.targetUrl)}
          onNavigationStateChange={(state) => { canGoBack.current = state.canGoBack; }}
          allowsBackForwardNavigationGestures={!fullscreen}
          // Page script and downloads
          injectedJavaScriptBeforeContentLoaded={PAGE_SCRIPT}
          injectedJavaScript={PAGE_SCRIPT}
          onMessage={onMessage}
          onFileDownload={({ nativeEvent }) => save({ url: nativeEvent.downloadUrl, name: '' })}
          // Camera and video
          mediaCapturePermissionGrantType="grantIfSameHostElseDeny"
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          allowsFullscreenVideo
          // Look like the website in a phone browser
          textZoom={100}
          bounces={false}
          overScrollMode="never"
          // Loading and failures
          onLoadEnd={() => setLoading(false)}
          onError={() => setFailed(true)}
          onHttpError={({ nativeEvent }) => nativeEvent.statusCode >= 500 && setFailed(true)}
          onRenderProcessGone={restart}
          onContentProcessDidTerminate={restart}
        />
      </KeyboardAvoidingView>
      {loading && !failed && (
        <View style={styles.cover}>
          <Text style={styles.brand}>Try Karo</Text>
          <ActivityIndicator size="large" color="#6B1D2A" />
        </View>
      )}
      {failed && (
        <View style={styles.cover}>
          <Notice title="Can't reach Try Karo" text="Check your internet connection and try again." action={restart} />
        </View>
      )}
    </SafeAreaView>
  );
}

function Notice({ title, text, action }: { title: string; text: string; action?: () => void }) {
  return (
    <View style={styles.notice}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      {action && (
        <Pressable accessibilityRole="button" onPress={action} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF8F1' },
  cover: { ...StyleSheet.absoluteFill, backgroundColor: '#FFF8F1', alignItems: 'center', justifyContent: 'center', gap: 20 },
  brand: { fontSize: 36, fontWeight: '700', color: '#45121B' },
  notice: { flex: 1, backgroundColor: '#FFF8F1', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  title: { fontSize: 24, fontWeight: '700', color: '#45121B', textAlign: 'center' },
  text: { fontSize: 16, color: '#5C5557', textAlign: 'center' },
  button: { marginTop: 12, backgroundColor: '#6B1D2A', borderRadius: 12, paddingHorizontal: 32, paddingVertical: 14 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
