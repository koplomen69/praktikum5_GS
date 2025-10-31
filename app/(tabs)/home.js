import { Heading, FlatList, Box, Text, Image, ScrollView } from "@gluestack-ui/themed";
import { Header } from "../../components";
import datas from "../../data";
import { Link } from "expo-router";
import { TouchableOpacity } from "react-native";

const Home = () => {
  const renderItem = ({ item }) => {
    if (!item || !item.image || !item.title || !item.date) {
      return null;
    }
    return (
      <Link
        href={{
          pathname: "/news-detail",
          params: item,
        }}
        asChild
      >
        <TouchableOpacity activeOpacity={0.5}>
          <Box
            p="$4"
            borderBottomColor="$coolGray300"
            borderBottomWidth={1}
            flexDirection="row"
            flex={1}
          >
            <Box flex={1} mr="$4">
              <Image
                source={{ uri: item.image }}
                w="$full"
                h="$full"
                alt="Image Data"
              />
            </Box>
            <Box flex={1.8}>
              <Text fontSize="$sm">{item.date}</Text>
              <Heading lineHeight="$md" fontSize="$md">
                <Text>{item.title}</Text> {/* Wrapped in Text */}
              </Heading>
            </Box>
          </Box>
        </TouchableOpacity>
      </Link>
    );
  };

  return (
    <Box flex={1} bg="$white">
      <Header title="News" />
      <Box py="$4" bg="$red700">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {datas.length > 0 ? (
            datas.map((item, index) => {
              return (
                <Link
                  href={{
                    pathname: "/news-detail",
                    params: item,
                  }}
                  key={item.id || index}
                  asChild
                >
                  <TouchableOpacity activeOpacity={0.5}>
                    <Box w="$48" mr="$4" ml={index === 0 ? "$4" : "$0"}>
                      <Image
                        source={{ uri: item.image }}
                        w="$full"
                        h="$24"
                        alt="Image Data"
                        mb="$2"
                      />
                      <Text fontSize="$xs" color="$textLight300">
                        {item.date}
                      </Text>
                      <Heading
                        fontSize="$sm"
                        lineHeight="$xs"
                        ellipsizeMode="tail"
                        numberOfLines={2}
                        color="$textLight50"
                      >
                        <Text>{item.title}</Text> {/* Wrapped in Text */}
                      </Heading>
                    </Box>
                  </TouchableOpacity>
                </Link>
              );
            })
          ) : (
            <Text color="$textLight50" px="$4">
              No featured news available
            </Text>
          )}
        </ScrollView>
      </Box>
      <FlatList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </Box>
  );
};

export default Home;