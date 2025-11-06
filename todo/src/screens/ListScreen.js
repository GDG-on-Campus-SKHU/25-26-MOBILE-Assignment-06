import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ListScreen({ navigation }) {
useEffect(() => {
  navigation.setOptions({
    title: '업데이트된 홈 타이틀',
  });
}, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>로그인 화면</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
  },
});