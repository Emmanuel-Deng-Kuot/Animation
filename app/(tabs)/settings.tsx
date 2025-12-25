import SwipeableCard from '@/components/SwipeableCard'
import React, { useMemo, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

type Card = {
  id: string
  label: string
  imageSource: any
}

const Settings = () => {
  const initialCards = useMemo<Card[]>(
    () => [
      {
        id: 'card-1',
        label: 'Mia, 24',
        imageSource: require('@/assets/images/elephant.jpg'),
      },
      {
        id: 'card-2',
        label: 'Leo, 26',
        imageSource: require('@/assets/images/flower.jpg'),
      },
      {
        id: 'card-3',
        label: 'Ava, 25',
        imageSource: require('@/assets/images/mountains.jpg'),
      },
    ],
    []
  )

  const [cards, setCards] = useState<Card[]>(initialCards)
  const [status, setStatus] = useState<string>('Swipe to decide')

  const handleSwipe = (card: Card, direction: 'left' | 'right') => {
    setCards((prev) => {
      const [, ...rest] = prev

      if (direction === 'right') {
        setStatus(`Saved ${card.label}`)
        const recycled = { ...card, id: `${card.id}-${Date.now()}` }
        return [...rest, recycled]
      }

      setStatus(`Skipped ${card.label}`)
      return rest.length ? rest : initialCards
    })
  }

  const visibleCards = cards.slice(0, 3)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.cardContainer}>
          {visibleCards.map((card, index) => (
            <SwipeableCard
              key={card.id}
              label={card.label}
              imageSource={card.imageSource}
              isActive={index === 0}
              stackIndex={index}
              onSwipeLeft={() => handleSwipe(card, 'left')}
              onSwipeRight={() => handleSwipe(card, 'right')}
            />
          ))}
        </View>

        <View style={styles.statusBar}>
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </View>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBar: {
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  statusText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})

export default Settings