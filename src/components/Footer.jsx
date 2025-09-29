// src/components/Footer.jsx
import React from 'react';
import { Container, Grid, Box, Text, VStack, HStack, Link, Icon,Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { 
  FiTwitter, 
  FiGithub, 
  FiLinkedin, 
  FiMail,
  FiArrowUp
} from 'react-icons/fi';

const MotionBox = motion(Box);

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box bg="gray.900" color="white" position="relative">
      <Container maxW="7xl" py={12}>
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
          gap={8}
          mb={8}
        >
          <VStack align="start" spacing={4}>
            <Text fontSize="2xl" fontWeight="bold" bgGradient="linear(to-r, brand.300, brand.400)" bgClip="text">
              NeuroAI
            </Text>
            <Text color="gray.400" fontSize="sm">
              Empowering businesses with cutting-edge artificial intelligence solutions.
            </Text>
            <HStack spacing={4}>
              {[FiTwitter, FiGithub, FiLinkedin, FiMail].map((IconComponent, index) => (
                <Link key={index} href="#" _hover={{ color: 'brand.300' }}>
                  <Icon as={IconComponent} w={5} h={5} />
                </Link>
              ))}
            </HStack>
          </VStack>

          <VStack align="start" spacing={4}>
            <Text fontWeight="bold" fontSize="lg">Product</Text>
            {['Features', 'Use Cases', 'Pricing', 'API Docs', 'Status'].map((item) => (
              <Link key={item} href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                {item}
              </Link>
            ))}
          </VStack>

          <VStack align="start" spacing={4}>
            <Text fontWeight="bold" fontSize="lg">Company</Text>
            {['About', 'Blog', 'Careers', 'Press', 'Partners'].map((item) => (
              <Link key={item} href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                {item}
              </Link>
            ))}
          </VStack>

          <VStack align="start" spacing={4}>
            <Text fontWeight="bold" fontSize="lg">Support</Text>
            {['Help Center', 'Contact', 'Documentation', 'Community', 'Security'].map((item) => (
              <Link key={item} href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                {item}
              </Link>
            ))}
          </VStack>
        </Grid>

        <Box borderTop="1px solid" borderColor="gray.700" pt={8}>
          <Flex justify="space-between" align="center" direction={{ base: 'column', md: 'row' }} gap={4}>
            <Text color="gray.400" fontSize="sm">
              © 2024 NeuroAI. All rights reserved.
            </Text>
            
            <HStack spacing={6}>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Privacy Policy
              </Link>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Terms of Service
              </Link>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Cookie Policy
              </Link>
            </HStack>

            <MotionBox
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Box
                as="button"
                onClick={scrollToTop}
                w={10}
                h={10}
                bg="brand.500"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                _hover={{ bg: 'brand.600' }}
              >
                <FiArrowUp />
              </Box>
            </MotionBox>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
};