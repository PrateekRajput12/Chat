import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { api } from "../services/api";

export default function RegisterScreen({ onGoLogin }: { onGoLogin: () => void }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async () => {
        try {
            const res = await api.post("/api/auth/register", { name, email, password });
            console.log("clicked")
            Alert.alert("✅ Registered", res.data?.message || "Success");
            onGoLogin();
        } catch (e: any) {
            Alert.alert("❌ Error", e?.response?.data?.message || e.message);
        }
    };

    return (
        <View style={{ flex: 1, padding: 16, justifyContent: "center", gap: 10 }}>
            <Text style={{ fontSize: 24, fontWeight: "700" }}>Register</Text>

            <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none"
                style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry
                style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

            <Button title="Create Account" onPress={register} />
            <Button title="Go to Login" onPress={onGoLogin} />
        </View>
    );
}