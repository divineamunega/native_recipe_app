import { Image, ImageBackground } from "expo-image";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import "./global.css";

import { Poppins_400Regular } from "@expo-google-fonts/poppins/400Regular";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins/600SemiBold";
import { useFonts } from "expo-font";

export default function Index() {
	const router = useRouter();
	const [fontsLoaded] = useFonts({ Poppins_600SemiBold, Poppins_400Regular });

	console.log(fontsLoaded);

	if (!fontsLoaded) return null;
	return (
		<ImageBackground
			source={require("../assets/images/splash.png")}
			style={{
				height: "100%",
			}}
			contentFit="cover"
		>
			<View className="h-full w-full flex items-center justify-evenly flex-col">
				<View className="w-52 h-52">
					<Image
						source={require("../assets/images/logo.png")}
						contentFit="contain"
						style={{ height: "100%", width: "100%" }}
					/>
				</View>
				<View className="flex flex-col gap-5">
					<Text
						className="text-7xl text-white font-black text-center leading-[6rem]"
						style={{ fontFamily: "Poppins_600SemiBold" }}
					>
						GET {"\n"} COOKING
					</Text>
					<Text
						style={{ fontFamily: "Poppins_400Regular" }}
						className="text-white text-xl text-center"
					>
						Simple Way to Find Tasty Recipe
					</Text>
					<TouchableOpacity onPress={() => router.push("/signin")}>
						<View className="w-fit bg-[#129575] py-5 px-10 rounded-lg mx-auto">
							<Text className="text-center text-white text-xl">
								Get Started
							</Text>
						</View>
					</TouchableOpacity>
				</View>
			</View>
		</ImageBackground>
	);
}
