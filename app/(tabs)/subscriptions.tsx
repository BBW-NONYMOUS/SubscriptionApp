import { Text } from 'react-native'
import React from 'react'

import {styled} from 'nativewind'
import { SafeAreaView as RNSafeAriaView} from 'react-native-safe-area-context';

import { useLocalSearchParams } from 'expo-router';

const SafeAreaView = styled(RNSafeAriaView)

const SubScription = () => {

  const { id } = useLocalSearchParams<{id: string}>();

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
        <Text>details: {id}</Text>
    </SafeAreaView>
  )
}

export default SubScription