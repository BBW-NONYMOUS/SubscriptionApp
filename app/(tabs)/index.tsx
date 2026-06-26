import image from '@/constants/images';
import React, { useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';



import { HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS } from '@/constants/data';
import { styled } from 'nativewind';
import { SafeAreaView as RNSafeAriaView } from 'react-native-safe-area-context';

import { icons } from '@/constants/icons';
import { formatCurrency } from '@/lib/utils';
import dayjs from 'dayjs';
import ListHeader from '../components/ListHeader';
import SubscriptionCard from '../components/SubscriptionCard';
import UpcomingSubscriptionCard from '../components/UpcomingSubscriptionCard';


const SafeAreaView = styled(RNSafeAriaView)

const Home = () => {

     const [ExpandedSubscription, setExpandedSubscription] = useState<string | null>(null)

     return (
          <SafeAreaView className='flex-1 bg-background p-5'>

               <View className='flex-1'>
                    <ListHeader title="All Subcription" />
                    <FlatList
                         ListHeaderComponent={() => (
                              <>

                                   <View className='home-header'>
                                        <View className='home-user'>
                                             <Image
                                                  source={image.avatar}
                                                  className='home-avatar'
                                             />
                                             <Text className="home-user-name">{HOME_USER.name}</Text>
                                        </View>

                                        <Image
                                             source={icons.plus}
                                             className='home-add-icon'
                                        />
                                   </View>
                                   <View className='home-balance-card'>
                                        <Text className='home-balance-label'>Balance</Text>
                                        <View className='home-balance-row'>
                                             <Text className="home-balance-amount">
                                                  {formatCurrency(HOME_BALANCE.amount)}
                                             </Text>

                                             <Text className="home-balance-date">
                                                  {dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD/YY')}
                                             </Text>
                                        </View>
                                   </View>
                                   <View className='mb-5'>
                                        <ListHeader title="Upcoming" />
                                        <FlatList
                                             data={UPCOMING_SUBSCRIPTIONS}
                                             renderItem={({ item }) => (
                                                  <UpcomingSubscriptionCard {...item} />
                                             )}
                                             keyExtractor={(item) => item.id}
                                             horizontal
                                             showsHorizontalScrollIndicator={false}
                                             ListEmptyComponent={<Text className='home-empty-state'>Up Coming Renewals..</Text>}
                                        />
                                   </View>
                              
                                   <ListHeader title="All Subscription"/>
                              </>
                         )}
                         data={HOME_SUBSCRIPTIONS}
                         renderItem={({ item }) => (
                              <SubscriptionCard {...item}
                                   expanded={ExpandedSubscription === item.id}
                                   onPress={() => setExpandedSubscription((prev) => (prev === item.id ? null : item.id))}
                              />
                         )}
                         keyExtractor={(item) => item.id}
                         extraData={ExpandedSubscription}
                         ItemSeparatorComponent={() => <View className='h-4 ' />}
                         showsVerticalScrollIndicator={false}
                         ListEmptyComponent={<Text className='text-center font-bold text-2xl'>No Subscription Yet.</Text>}
                    />

               </View>
          </SafeAreaView>
     );
}

export default Home