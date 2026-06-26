import { View,Image, Text } from 'react-native'
import React from 'react'
import { formatCurrency } from '@/lib/utils'


const UpcomingSubscriptionCard = ({name, price,currency, daysLeft, icon} : UpcomingSubscription) => {
  return (
    <View className="upcoming-card">
      <View className="upcoming-row">
          <Image className="upcoming-icon" source={icon}/>
          <View >
               <Text className="upcoming-price">
                    {formatCurrency(price, currency)}
               </Text>
               <Text className="upcoming-meta" numberOfLines={1}>
                    {daysLeft > 1 ?`${daysLeft} days left` : 'Last day'}
               </Text>
          </View>
      </View>
    </View>
  )
}

export default UpcomingSubscriptionCard