// src/components/FAQ.jsx
import React, { useState } from 'react';
import { Container, Box, Text, VStack, HStack, Icon, Flex } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const MotionBox = motion(Box);

const faqs = [
  {
    question: 'How accurate are your AI models?',
    answer: 'Our models achieve 98%+ accuracy on standard benchmarks and are continuously improved with new data and techniques.'
  },
  {
    question: 'Can I integrate with my existing systems?',
    answer: 'Yes! We provide comprehensive APIs, SDKs, and documentation for easy integration with any tech stack.'
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'We offer 24/7 email support for all plans, with priority phone support available on Professional and Enterprise tiers.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use enterprise-grade security with end-to-end encryption, SOC 2 compliance, and regular security audits.'
  },
  {
    question: 'Can I train custom models?',
    answer: 'Yes, Enterprise customers can train custom models on their proprietary data with our expert guidance.'
  }
];

export const FAQ = () => {
  return (
    <Box py={20} bg="white">
      <Container maxW="4xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">FAQ</Text>
          <Text fontSize="4xl" fontWeight="bold">Frequently Asked Questions</Text>
          <Text fontSize="lg" color="gray.600">
            Everything you need to know about the product and billing.
          </Text>
        </VStack>

        <VStack spacing={4}>
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </VStack>
      </Container>
    </Box>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MotionBox
      w="full"
      bg="white"
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      boxShadow="sm"
      whileHover={{ boxShadow: 'md' }}
      transition={{ duration: 0.2 }}
    >
      <Box
        p={6}
        cursor="pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Flex justify="space-between" align="center">
          <Text fontWeight="semibold" fontSize="lg">{question}</Text>
          <Icon
            as={isOpen ? FiMinus : FiPlus}
            w={5}
            h={5}
            color="brand.500"
          />
        </Flex>

        <AnimatePresence>
          {isOpen && (
            <MotionBox
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              overflow="hidden"
            >
              <Text mt={4} color="gray.600" lineHeight="tall">
                {answer}
              </Text>
            </MotionBox>
          )}
        </AnimatePresence>
      </Box>
    </MotionBox>
  );
};