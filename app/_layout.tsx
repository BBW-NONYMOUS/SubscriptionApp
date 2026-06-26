import { Stack } from 'expo-router'
import '@/global.css'
import { SplashScreen } from 'expo-router'

import {useFonts} from 'expo-font'
import React, { useEffect } from 'react'

const RootLayout = () => {
  const [fontsloaded] = useFonts({
    'sans-light': require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    'sans-regular': require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    'sans-medium': require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    'sans-semibold': require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    'sans-bold': require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    'sans-extrabold': require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf")
  })

  useEffect(()=>{
    if(fontsloaded){
      SplashScreen.hideAsync();
    }
  }, [fontsloaded])

  if(!fontsloaded){
    return null;
  }

  return (
    <Stack screenOptions={{headerShown: false}}/>

  )
}

export default RootLayout;