import axios from "axios";

// ✅ For Android emulator: http://10.0.2.2:4000
// ✅ For real phone on same WiFi: http://YOUR_PC_IP:4000
export const API_BASE = "http://192.168.31.150:4000";

export const api = axios.create({
    baseURL: API_BASE,
    timeout: 15000,
});