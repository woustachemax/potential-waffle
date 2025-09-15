import { Text, View } from "react-native";
import '../global.css';

export default function Home() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl text-center text-bold color-dark-200">Welcome to Pottential Waffle!</Text>
      {/* <Link href="/Onboarding">Onboard</Link> */}
      {/* <Link href="/movie/avengers">Avenger Movie</Link> just for testingg*/ } 

    </View>
  );
}
