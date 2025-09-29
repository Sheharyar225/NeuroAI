// src/components/CTA.jsx
import React from 'react';
import { Container, Box, Text, VStack, Button, Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FiZap } from 'react-icons/fi';

const MotionBox = motion(Box);
const MotionButton = motion(Button);

export const CTA = () => {
  return (
    <Box py={20} bgGradient="linear(to-r, brand.500, brand.600)">
      <Container maxW="4xl">
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <VStack spacing={6} textAlign="center" color="white">
            <Text fontSize="4xl" fontWeight="bold">
              Ready to Transform Your Business?
            </Text>
            
            <Text fontSize="xl" opacity={0.9}>
              Join thousands of companies using our AI platform to drive growth and innovation.
            </Text>

            <Flex gap={4} flexWrap="wrap" justify="center">
              <MotionButton
                size="lg"
                colorScheme="white"
                variant="outline"
                _hover={{ bg: 'white', color: 'brand.500' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule a Demo
              </MotionButton>
              
              <MotionButton
                size="lg"
                colorScheme="white"
                bg="white"
                color="brand.500"
                rightIcon={<FiZap />}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 10px 25px rgba(255, 255, 255, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </MotionButton>
            </Flex>

            <Text fontSize="sm" opacity={0.8}>
              No credit card required • 14-day free trial • Cancel anytime
            </Text>
          </VStack>
        </MotionBox>
      </Container>
    </Box>
  );
};