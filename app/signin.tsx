import { Poppins_400Regular } from "@expo-google-fonts/poppins/400Regular";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins/600SemiBold";
import { FontAwesome } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import "./global.css";

export default function Index() {
	const [count, setCount] = useState(0);
	const [fontsLoaded] = useFonts({ Poppins_600SemiBold, Poppins_400Regular });
	return (
		<View className="flex flex-col justify-between h-full px-10 py-36">
			<View>
				<Text
					style={{ fontFamily: "Poppins_600SemiBold" }}
					className="text-5xl"
				>
					Hello,
				</Text>
				<Text style={{ fontFamily: "Poppins_400Regular" }} className="text-2xl">
					Welcome Back!
				</Text>
			</View>

			<View className="flex flex-col gap-5">
				<View className="flex flex-col gap-2">
					<Text
						className="text-lg "
						style={{ fontFamily: "Poppins_400Regular" }}
					>
						Email
					</Text>
					<TextInput
						className="border-[#D9D9D9] border-2 py-5 px-4 rounded-lg"
						placeholder="Enter Email"
					/>
				</View>
				<View className="flex flex-col gap-2">
					<Text
						className="text-lg "
						style={{ fontFamily: "Poppins_400Regular" }}
					>
						Enter Password
					</Text>
					<TextInput
						className="border-[#D9D9D9] border-2 py-5 px-4 rounded-lg"
						placeholder="Enter Password"
					/>
				</View>
				<Text
					className="text-[#FF9C00]"
					style={{ fontFamily: "Poppins_400Regular" }}
				>
					Forgot Password?
				</Text>
				<TouchableOpacity>
					<View className="bg-[#129575] py-5 px-10 rounded-lg w-full">
						<Text className="text-center text-white text-xl">Sign in</Text>
					</View>
				</TouchableOpacity>
				<View
					style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
					className="w-[80%] mx-auto "
				>
					<View style={{ flex: 1, height: 1, backgroundColor: "#D9D9D9" }} />
					<View>
						<Text style={{ textAlign: "center" }} className="text-[#D9D9D9]">
							Or Sign In With
						</Text>
					</View>
					<View style={{ flex: 1, height: 1, backgroundColor: "#D9D9D9" }} />
				</View>
				<View
					style={{
						display: "flex",
						flexDirection: "row",
						justifyContent: "center",
					}}
					className="w-full gap-4"
				>
					<View className="p-3 shadow-slate-400 shadow-sm">
						<FontAwesome name="google" size={30} />
					</View>
					<View
						className="p-4 shadow-slate-400/30 shadow-lg"
						style={{ elevation: 5 }}
					>
						<FontAwesome name="facebook" size={30} />
					</View>
				</View>
			</View>
			<View>
				<Text
					style={{ fontFamily: "Poppins_600SemiBold" }}
					className="text-lg text-center"
				>
					Don't have an account? <Text className="text-[#FF9C00]">Sign Up</Text>
				</Text>
			</View>
		</View>
	);
}
