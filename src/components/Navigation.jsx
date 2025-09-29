// src/components/Navigation.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  IconButton,
  useDisclosure,
  VStack,
  Container,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons';
import { FiArrowRight } from 'react-icons/fi';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isOpen, onToggle } = useDisclosure();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Features', 'Use Cases', 'Integration', 'Pricing', 'FAQ'];

  return (
    <MotionBox
      position="fixed"
      w="100%"
      zIndex={1000}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box
        bg={isScrolled ? 'white' : 'transparent'}
        backdropFilter={isScrolled ? 'blur(10px)' : 'none'}
        boxShadow={isScrolled ? 'lg' : 'none'}
        transition="all 0.3s"
      >
        <Container maxW="7xl">
          <Flex h="16" alignItems="center" justify="space-between">
            <MotionBox whileHover={{ scale: 1.05 }}>
              <Text fontSize="2xl" fontWeight="bold" bgGradient="linear(to-r, brand.500, brand.600)" bgClip="text">
                NeuroAI
              </Text>
            </MotionBox>

            <HStack spacing={8} display={{ base: 'none', md: 'flex' }}>
              {navItems.map((item) => (
                <Button
                  key={item}
                  variant="ghost"
                  fontWeight="medium"
                  _hover={{ color: 'brand.500', transform: 'translateY(-2px)' }}
                  transition="all 0.2s"
                >
                  {item}
                </Button>
              ))}
            </HStack>

            <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
              <Button variant="ghost" fontWeight="medium">
                Sign In
              </Button>
              <MotionButton
                rightIcon={<FiArrowRight />}
                colorScheme="brand"
                bgGradient="linear(to-r, brand.500, brand.600)"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(14, 165, 233, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Free
              </MotionButton>
            </HStack>

            <IconButton
              display={{ base: 'flex', md: 'none' }}
              onClick={onToggle}
              icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
              variant="ghost"
              aria-label="Toggle Navigation"
            />
          </Flex>
        </Container>

        <AnimatePresence>
          {isOpen && (
            <MotionBox
              display={{ base: 'block', md: 'none' }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <VStack p={4} spacing={4} bg="white" boxShadow="lg">
                {navItems.map((item) => (
                  <Button key={item} variant="ghost" w="full" justifyContent="flex-start">
                    {item}
                  </Button>
                ))}
                <Button w="full" colorScheme="brand" mt={4}>
                  Get Started
                </Button>
              </VStack>
            </MotionBox>
          )}
        </AnimatePresence>
      </Box>
    </MotionBox>
  );
};

const MotionButton = motion(Button);