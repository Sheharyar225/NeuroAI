// src/components/UseCases.jsx
import React from 'react';
import { Container, Grid, Box, Text, VStack, HStack, Badge, Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const MotionGrid = motion(Grid);

const useCases = [
  {
    industry: 'E-commerce',
    title: 'Personalized Shopping',
    description: 'AI-powered recommendations and customer behavior analysis',
    metrics: ['+35% Conversion', '+42% Revenue'],
    color: 'blue'
  },
  {
    industry: 'Healthcare',
    title: 'Medical Diagnosis',
    description: 'Advanced image recognition and patient data analysis',
    metrics: ['98% Accuracy', '2x Faster'],
    color: 'green'
  },
  {
    industry: 'Finance',
    title: 'Fraud Detection',
    description: 'Real-time transaction monitoring and anomaly detection',
    metrics: ['99.9% Precision', '-85% Fraud'],
    color: 'red'
  },
  {
    industry: 'Manufacturing',
    title: 'Predictive Maintenance',
    description: 'Equipment monitoring and failure prediction',
    metrics: ['-60% Downtime', '+25% Efficiency'],
    color: 'purple'
  }
];

export const UseCases = () => {
  return (
    <Box py={20} bg="white">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">INDUSTRY SOLUTIONS</Text>
          <Text fontSize="4xl" fontWeight="bold">Trusted Across Industries</Text>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Discover how leading companies leverage our AI platform
          </Text>
        </VStack>

        <MotionGrid
          templateColumns={{ base: '1fr', lg: 'repeat(2, 1fr)' }}
          gap={8}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {useCases.map((useCase, index) => (
            <MotionBox
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <UseCaseCard {...useCase} />
            </MotionBox>
          ))}
        </MotionGrid>
      </Container>
    </Box>
  );
};

const UseCaseCard = ({ industry, title, description, metrics, color }) => (
  <MotionBox
    p={6}
    bg="white"
    borderRadius="2xl"
    border="1px solid"
    borderColor="gray.200"
    boxShadow="lg"
    whileHover={{ 
      y: -5,
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
    }}
    transition={{ duration: 0.3 }}
  >
    <VStack align="start" spacing={4}>
      <Badge colorScheme={color} px={3} py={1} borderRadius="full" fontSize="xs">
        {industry}
      </Badge>
      
      <Text fontWeight="bold" fontSize="xl">{title}</Text>
      <Text color="gray.600">{description}</Text>
      
      <HStack spacing={4}>
        {metrics.map((metric, index) => (
          <Badge
            key={index}
            colorScheme="gray"
            px={3}
            py={1}
            borderRadius="full"
            fontSize="xs"
            fontWeight="medium"
          >
            {metric}
          </Badge>
        ))}
      </HStack>
    </VStack>
  </MotionBox>
);