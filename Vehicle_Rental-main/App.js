import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './components/LoginScreen.jsx';
import HomeScreen from './components/HomeScreen.jsx';
import DetailsScreen from './components/DetailsScreen.jsx';
import AdminScreen from './components/AdminScreen.jsx';

const Stack = createStackNavigator();

// Default image in case a car has no image
const DEFAULT_CAR_IMAGE =
  'https://img.freepik.com/free-vector/blue-sedan-car-isolated-white-vector_53876-64366.jpg';

export default function App() {
  // 1. 'vehicles' is the variable holding the list of cars.
  // 2. 'setVehicles' is the ONLY function allowed to change that list.
  // We put it here ("Lift State Up") so both Home (read) and Admin (write) can access it.
  const [vehicles, setVehicles] = useState([
    { id: '1', name: 'Toyota Corolla', price: 60, image: DEFAULT_CAR_IMAGE },
    { id: '2', name: 'BMW X5', price: 150, image: DEFAULT_CAR_IMAGE },
  ]);

  // Simple front-end "auth" role: null | 'admin' | 'user'
  const [userRole, setUserRole] = useState(null);

  // Function to add a new vehicle to the list
  // t5ali le9dom meloul ou tzid car jdida lel array a5er wahda
  const addVehicle = (car) => {
    setVehicles((prev) => [...prev, { ...car, image: car.image || DEFAULT_CAR_IMAGE }]);
  };

  // Login handler used by LoginScreen
  const handleLogin = (username, password) => {
    if (username === 'admin' && password === '1234') {
      setUserRole('admin');
      return 'admin';
    }

    // Any non-empty username/password that is NOT admin becomes a normal user
    if (username && password) {
      setUserRole('user');
      return 'user';
    }

    return null;
  };

  // Logout handler used by Home (and other screens if needed)
  const makeLogoutHandler = (navigation) => () => {
    setUserRole(null);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* LOGIN SCREEN (no backend, only simple check) */}
        <Stack.Screen name="Login" options={{ headerShown: false }}>
          {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
        </Stack.Screen>

        {/* HOME SCREEN: shows list + logout + (if admin) Admin FAB */}
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              vehicles={vehicles}
              userRole={userRole}
              onLogout={makeLogoutHandler(props.navigation)}
            />
          )}
        </Stack.Screen>

        {/* DETAILS SCREEN: rent flow (days + date) */}
        <Stack.Screen name="Details" component={DetailsScreen} />

        {/* ADMIN SCREEN: only reachable from FAB when userRole === 'admin' */}
        <Stack.Screen name="Admin">
          {(props) => <AdminScreen {...props} addNewCar={addVehicle} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}