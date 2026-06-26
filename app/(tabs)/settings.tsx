import { View, Text } from 'react-native'
import React from 'react'

import {styled} from 'nativewind'
import { Link } from 'expo-router';
import { SafeAreaView as RNSafeAriaView} from 'react-native-safe-area-context';

const SafeAreaView = styled(RNSafeAriaView)
const Settings = () => {
  return (
    <SafeAreaView className= 'flex-1 bg-background p-5'>
          <Text>Settings</Text>
    </SafeAreaView>
  )
}

export default Settings