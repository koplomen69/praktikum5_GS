// news-detail.js
import { Box, Heading, Text, Image, ScrollView, VStack, HStack } from "@gluestack-ui/themed";
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const NewsDetail = () => {
  const params = useLocalSearchParams();

  // Ambil data dari params dengan fallback
  const title = typeof params.title === "string" ? params.title : "Berita Tidak Ditemukan";
  const date = typeof params.date === "string" ? params.date : "";
  const image = typeof params.image === "string" ? params.image : null;
  const description = typeof params.description === "string" ? params.description : "Deskripsi berita tidak tersedia.";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Box flex={1}>
        <Header title="Detail Berita" withBack={true} />

        <ScrollView flex={1} showsVerticalScrollIndicator={false}>
          <VStack space="md" p="$4">

            {/* Gambar Berita */}
            {image ? (
              <Image
                source={{ uri: image }}
                alt={title}
                w="$full"
                h="$64"
                resizeMode="cover"
                borderRadius="$lg"
                mb="$4"
              />
            ) : (
              <Box
                w="$full"
                h="$64"
                bg="$coolGray200"
                borderRadius="$lg"
                justifyContent="center"
                alignItems="center"
                mb="$4"
              >
                <Text color="$coolGray500">Gambar tidak tersedia</Text>
              </Box>
            )}

            {/* Tanggal */}
            <Text fontSize="$xs" color="$coolGray500">
              {date || "Tanggal tidak tersedia"}
            </Text>

            {/* Judul Berita */}
            <Heading size="xl" lineHeight="$xl">
              {title}
            </Heading>

            {/* Deskripsi Berita */}
            <Text fontSize="$md" color="$coolGray700" lineHeight="$lg">
              {description}
            </Text>
          </VStack>
        </ScrollView>
      </Box>
    </SafeAreaView>
  );
};

export default NewsDetail;