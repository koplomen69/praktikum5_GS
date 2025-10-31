import { Center, Heading, Box } from "@gluestack-ui/themed"; // Ensure Box is included
import { Header } from "../../components";

const ForYou = () => {
  return (
    <Box flex={1} bg="$white">
      <Header title="For You" />
      <Center flex={1}>
        <Heading>For You</Heading>
      </Center>
    </Box>
  );
};

export default ForYou;