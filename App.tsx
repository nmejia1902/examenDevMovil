import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Inicio from "./pantallas/Inicio";
import Transferencia from "./pantallas/Transferencia";
import Historico from "./pantallas/Historico";

import { BancoProvider } from "./providers/BancoProvider";

const Tab = createBottomTabNavigator();

export default function App() {

  return (
    <BancoProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Inicio" component={Inicio} />
          <Tab.Screen name="Transferencia" component={Transferencia} />
          <Tab.Screen name="Historico" component={Historico} />
        </Tab.Navigator>
      </NavigationContainer>
    </BancoProvider>
  );
} 