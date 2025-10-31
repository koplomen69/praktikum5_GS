import { Center, Heading } from "@gluestack-ui/themed";
import { Header } from "../../components";

const Profile = () => {
  return (
    <Box flex={1} bg="$white">
      <Header title="Profile" />
      <Center flex={1}>
        <Heading>Profile</Heading>
      </Center>
    </Box>
  );
};

export default Profile;