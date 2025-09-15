import { FlatList } from 'react-native'
import  {useState, useEffect } from "react"
import { CardHorizontalFood } from './food'

export interface FoodProps{
     id: number;
     name: string;
     price: number;
     time: number;
     delivery: string;
     rating:  number;
     image: string;
     restaurantId: string;
}


export function TrendingFoods() {
    const [foods, setFoods] = useState<FoodProps[]>([])

    useEffect(() =>{
        async function getFoods() {
            const response = await fetch("http://192.168.56.1:3000/foods")
            const data = await response.json()
           setFoods(data)
        }
        getFoods();
    }, [])


  return (
   <FlatList
   data={foods}
   renderItem={({item}) => <CardHorizontalFood food={item}/> }
   horizontal={true}
   contentContainerStyle={{gap: 14, paddingLeft: 16, paddingRight: 16}}
   showsHorizontalScrollIndicator={false}
   />
  )
}