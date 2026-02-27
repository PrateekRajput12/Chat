import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const API_BASE_URL = "http://localhost:4000"; // change if using real phone

export default function Login() {
    const [email, setEmail] = useState("prateek@test.com");
    const [password, setPassword] = useState("123456");

    const login = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            await AsyncStorage.setItem("token", data.token);

            router.replace("/"); // go to home
        } catch (err: any) {
            Alert.alert("Login Failed", err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>Login</Text>

            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={{ borderWidth: 1, padding: 10, marginTop: 10 }}
            />

            <TextInput
                placeholder="Password"
                value={password}
                secureTextEntry
                onChangeText={setPassword}
                style={{ borderWidth: 1, padding: 10, marginTop: 10 }}
            />

            <Button title="Login" onPress={login} />

            <Button title="Go to Register" onPress={() => router.push("/register")} />
        </View>
    );
}