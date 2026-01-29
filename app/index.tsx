import { SafeAreaView } from "react-native-safe-area-context";
import { Text, TextInput, Button } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function IndexPage() {
    const [name, setName] = useState("");
    const [umur, setUmur] = useState("");
    const [kelas, setKelas] = useState("");
    const [jurusan, setJurusan] = useState("");

    async function storeData() {
        await AsyncStorage.setItem("name", name);
        await AsyncStorage.setItem("umur", umur);
        await AsyncStorage.setItem("kelas", kelas);
        await AsyncStorage.setItem("jurusan", jurusan);
    }

    async function removeData() {
        await AsyncStorage.removeItem("name");
        await AsyncStorage.removeItem("umur");
        await AsyncStorage.removeItem("kelas");
        await AsyncStorage.removeItem("jurusan");
        setName("");
        setUmur("");
        setKelas("");
        setJurusan("");
    }

    async function getData() {
        const nameValue = await AsyncStorage.getItem("name");
        const umurValue = await AsyncStorage.getItem("umur");
        const kelasValue = await AsyncStorage.getItem("kelas");
        const jurusanValue = await AsyncStorage.getItem("jurusan");

        if (nameValue !== null) setName(nameValue);
        if (umurValue !== null) setUmur(umurValue);
        if (kelasValue !== null) setKelas(kelasValue);
        if (jurusanValue !== null) setJurusan(jurusanValue);
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <SafeAreaView>
            <Text>Nama: {name}</Text>
            <Text>Umur: {umur}</Text>
            <Text>Kelas: {kelas}</Text>
            <Text>Jurusan: {jurusan}</Text>

            <TextInput placeholder="Masukkan nama" onChangeText={setName} />
            <TextInput placeholder="Masukkan umur" onChangeText={setUmur} />
            <TextInput placeholder="Masukkan kelas" onChangeText={setKelas} />
            <TextInput placeholder="Masukkan jurusan" onChangeText={setJurusan} />

            <Button title="simpan" onPress={storeData} />
            <Button title="hapus" onPress={removeData} />
            <Button title="Ambil" onPress={getData} />
        </SafeAreaView>
    );
}