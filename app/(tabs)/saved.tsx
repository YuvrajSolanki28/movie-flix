import { icons } from "@/constants/icons";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Save = () => {
  return (
    <SafeAreaView className="flex-1 px-10 bg-primary">
      <View className="flex flex-col items-center justify-center flex-1 gap-5">
        <Image source={icons.save} className="size-10" tintColor="#fff" />
        <Text className="text-base text-gray-500">Save</Text>
      </View>
    </SafeAreaView>
  );
};

export default Save;