import { Center, Heading, Box } from "@gluestack-ui/themed"; // Ensure Box is included
import { Header } from "../../components";

const Video = () => {
  return (
    <Box flex={1} bg="$white">
      <Header title="Video" />
      <Center flex={1}>
        <Heading>Video</Heading>
      </Center>
    </Box>
  );
};

export default Video;