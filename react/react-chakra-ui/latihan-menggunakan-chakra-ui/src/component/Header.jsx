// import { Box, Container, Text } from "@chakra-ui/react";
// import viteLogo from "/vite.svg";

// export default function Header() {
//   return (
//     <Box
//       as="header"
//       position="fixed"
//       py={4}
//       px={10}
//       width="100%"
//       display="flex"
//       alignItems="center"
//       justifyContent="space-between"
//       bg="teal.500"
//       color="white"
//       textAlign="center"
//       fontSize="xl"
//       fontWeight="bold"
//     >
//       <Box mx="auto" flex={1}>
//         <img src={viteLogo} alt="Vite Logo" style={{ height: "40px" }} />
//       </Box>
//       <Text flex={2} left="4" fontSize="lg" fontWeight="normal">
//         Welcome to My Website
//       </Text>
//     </Box>
//   );
// }

import {
  Box,
  Flex,
  Button,
  Heading,
  HStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const Header = () => {
  // Mengatur warna adaptif (terang/gelap)
  const bg = useColorModeValue("white", "gray.800");
  // const color = useColorModeValue("gray.600", "white");

  return (
    <Box bg={bg} px={4} boxShadow="sm" position="sticky" top="0" zIndex="10">
      <Flex h={16} alignItems="center" justifyContent="space-between">
        {/* Logo / Judul Blog */}
        <Heading size="md" color="blue.500">
          MyAI-Blog
        </Heading>

        {/* Menu Navigasi */}
        <HStack spacing={8} alignItems="center">
          <HStack as="nav" spacing={4} display={{ base: "none", md: "flex" }}>
            <Button as={RouterLink} to="/" variant="ghost">
              Beranda
            </Button>
            <Button as={RouterLink} to="/blog" variant="ghost">
              Artikel
            </Button>
            <Button as={RouterLink} to="/tentang" variant="ghost">
              Tentang
            </Button>
          </HStack>

          {/* Tombol Aksi */}
          <Button as={RouterLink} to="/kontak" colorScheme="blue" size="sm">
            Kontak
          </Button>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Header;
