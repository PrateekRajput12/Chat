import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const API_BASE_URL = "http://localhost:4000";

export default function Register() {
    const [name, setName] = useState("Prateek");
    const [email, setEmail] = useState("prateek@test.com");
    const [password, setPassword] = useState("123456");

    const register = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role: "customer",
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            await AsyncStorage.setItem("token", data.token);

            router.replace("/");
        } catch (err: any) {
            Alert.alert("Register Failed", err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>Register</Text>

            <TextInput
                placeholder="Name"
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, padding: 10, marginTop: 10 }}
            />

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

            <Button title="Register" onPress={register} />

            <Button title="Go to Login" onPress={() => router.push("/login")} />
        </View>
    );
}