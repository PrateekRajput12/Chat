import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { api } from "../services/api";

export default function LoginScreen({ onGoRegister }: { onGoRegister: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await api.post("/api/auth/login", { email, password });
            Alert.alert("✅ Logged in", `Welcome ${res.data?.data?.user?.name || ""}`);
            // Next day: we will store token in SecureStore and navigate to Chat screens
        } catch (e: any) {
            Alert.alert("❌ Error", e?.response?.data?.message || e.message);
        }
    };

    return (
        <View style={{ flex: 1, padding: 16, justifyContent: "center", gap: 10 }}>
            <Text style={{ fontSize: 24, fontWeight: "700" }}>Login</Text>

            <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none"
                style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry
                style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

            <Button title="Login" onPress={login} />
            <Button title="Create new account" onPress={onGoRegister} />
        </View>
    );
}