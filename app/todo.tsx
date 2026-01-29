import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Appbar,
  Button,
  Surface,
  TextInput,
  List,
  Dialog,
  Portal,
} from "react-native-paper";

type Siswa = {
  id: string;
  nama: string;
  kelas: string;
  jurusan: string;
};

export default function DataSiswaPage() {
  const [data, setData] = useState<Siswa[]>([]);
  const [visible, setVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const res = await AsyncStorage.getItem("siswa");
    if (res) setData(JSON.parse(res));
  }

  async function saveStorage(newData: Siswa[]) {
    setData(newData);
    await AsyncStorage.setItem("siswa", JSON.stringify(newData));
  }

  async function addSiswa() {
    if (!nama || !kelas || !jurusan) return;

    const newData: Siswa = {
      id: Math.random().toString(),
      nama,
      kelas,
      jurusan,
    };

    saveStorage([newData, ...data]);
    setNama("");
    setKelas("");
    setJurusan("");
  }

  function openEdit(item: Siswa) {
    setEditId(item.id);
    setNama(item.nama);
    setKelas(item.kelas);
    setJurusan(item.jurusan);
    setVisible(true);
  }

  async function saveEdit() {
    if (!editId) return;

    const updated = data.map((i) =>
      i.id === editId
        ? { ...i, nama, kelas, jurusan }
        : i
    );

    saveStorage(updated);
    setVisible(false);
    resetForm();
  }

  async function deleteSiswa(id: string) {
    const updated = data.filter((i) => i.id !== id);
    saveStorage(updated);
  }

  function resetForm() {
    setEditId(null);
    setNama("");
    setKelas("");
    setJurusan("");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Data Siswa" />
      </Appbar.Header>

      <ScrollView style={{ padding: 16 }}>
        {/* FORM INPUT */}
        <Surface style={{ padding: 16, borderRadius: 12 }}>
          <TextInput label="Nama Siswa" value={nama} onChangeText={setNama} />
          <TextInput label="Kelas" value={kelas} onChangeText={setKelas} />
          <TextInput label="Jurusan" value={jurusan} onChangeText={setJurusan} />
          <Button mode="contained" onPress={addSiswa} style={{ marginTop: 8 }}>
            Tambah Siswa
          </Button>
        </Surface>

        {/* LIST SISWA */}
        {data.map((item) => (
          <List.Item
            key={item.id}
            title={item.nama}
            description={`Kelas: ${item.kelas} | Jurusan: ${item.jurusan}`}
            right={() => (
              <View>
                <Button onPress={() => openEdit(item)}>Edit</Button>
                <Button onPress={() => deleteSiswa(item.id)}>Delete</Button>
              </View>
            )}
          />
        ))}
      </ScrollView>

      {/* DIALOG EDIT */}
      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Edit Siswa</Dialog.Title>
          <Dialog.Content>
            <TextInput label="Nama" value={nama} onChangeText={setNama} />
            <TextInput label="Kelas" value={kelas} onChangeText={setKelas} />
            <TextInput label="Jurusan" value={jurusan} onChangeText={setJurusan} />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Batal</Button>
            <Button onPress={saveEdit}>Simpan</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}