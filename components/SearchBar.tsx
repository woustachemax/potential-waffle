import { icons } from '@/constants/icons'
import React from 'react'
import { Image, TextInput, View } from 'react-native'

interface SearchBarProps{
    placeholder: string,
    onPress: ()=>void
}

const SearchBar = ({placeholder, onPress}: SearchBarProps) => {
  return (
    <View className='flex flex-row mt-4 mx-5'>
        <Image source={icons.search}
        className="w-5 h-5"
        resizeMode="contain"
        tintColor="#AB8BFF"
        />
        <TextInput
        placeholder={placeholder}
        onPress={onPress}
        className='px-4'
        placeholderTextColor="#A8B5DB"/>
    </View>
  )
}

export default SearchBar