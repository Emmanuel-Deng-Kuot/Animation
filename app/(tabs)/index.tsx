import AnimatedButton from '@/components/ButtonAnimated'
import React from 'react'
import { View } from 'react-native'

const Home = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <AnimatedButton />
    </View>
  )
}

export default Home