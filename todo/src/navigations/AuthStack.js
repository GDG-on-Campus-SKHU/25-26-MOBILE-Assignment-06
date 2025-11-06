import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Alert, Button, Text, View } from 'react-native';
import ListScreen from "../screens/ListScreen";
import SignInScreen from "../screens/SignInScreen";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator 
      screenOptions={{
        headerTintColor: 'blue',
        headerBackTitle: 'back',
        headerTitleStyle: {
          fontSize: 16,
          fontWeight: 'bold',
        }, 
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen 
        name="SignIn" 
        component={SignInScreen}
        options={{
          title: '로그인 화면',
          headerTitle: ({ children }) => (
            <View>
              <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{children}</Text>
            </View>
          ),
          headerRight: () => (
            <Button title="우측 버튼" onPress={() => Alert.alert('버튼 클릭됨')} />
          ), 
        }}
        />

    <Stack.Screen
    name="List"
    component={ListScreen}
    options={{
      title: '리스트 화면',
    }} />

    </Stack.Navigator>
  );
}

export default AuthStack;