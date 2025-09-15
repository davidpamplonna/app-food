import { View} from 'react-native'
import {useState, useEffect} from "react"
import {RestaurantItem} from "./item"

export interface RestaurantsListProps {
    id: string;
    name: string;
    image: string;
}

export  function RestaurantsList() {

    const [restaurants, setRestaurants] = useState<RestaurantsListProps[]>([])
        
            useEffect(() =>{
                async function getFoods() {
                    const response = await fetch("http:localhost/restaurants")
                    const data = await response.json()
                   setRestaurants(data)
                }
                getFoods();
            }, [])


  return (
    <View className='px-4 flex-1 w-full h-full mb-11 gap-4'>
        {restaurants.map(item => (
            <RestaurantItem item={item} key={item.id} />
        ))}
    </View>
  )
}