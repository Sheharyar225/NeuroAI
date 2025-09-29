// src/components/AIFeatures.jsx
import React from 'react';
import { Container, Grid, Box, Text, VStack, Icon, Flex, HStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { 
  FiCpu, 
  FiBarChart, 
  FiShield, 
  FiCloud, 
  FiCode,
  FiMessageSquare
} from 'react-icons/fi';

const MotionBox = motion(Box);
const MotionGrid = motion(Grid);

const features = [
  {
    icon: FiCpu,
    title: 'Advanced ML Models',
    description: 'State-of-the-art machine learning algorithms trained on massive datasets',
    color: 'blue'
  },
  {
    icon: FiBarChart,
    title: 'Real-time Analytics',
    description: 'Get instant insights and predictions with live data processing',
    color: 'green'
  },
  {
    icon: FiShield,
    title: 'Enterprise Security',
    description: 'Bank-level security with end-to-end encryption and compliance',
    color: 'red'
  },
  {
    icon: FiCloud,
    title: 'Cloud Native',
    description: 'Deploy anywhere with our scalable cloud infrastructure',
    color: 'purple'
  },
  {
    icon: FiCode,
    title: 'API First',
    description: 'Easy integration with comprehensive REST APIs and SDKs',
    color: 'orange'
  },
  {
    icon: FiMessageSquare,
    title: 'Smart Automation',
    description: 'Automate complex workflows with intelligent decision making',
    color: 'teal'
  }
];

export const AIFeatures = () => {
  return (
    <Box py={20} bg="white">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">POWERFUL FEATURES</Text>
          <Text fontSize="4xl" fontWeight="bold">Everything You Need to Succeed</Text>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Our AI platform provides cutting-edge tools to transform your business operations
          </Text>
        </VStack>

        <MotionGrid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
          gap={8}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {features.map((feature, index) => (
            <MotionBox
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <FeatureCard {...feature} />
            </MotionBox>
          ))}
        </MotionGrid>
      </Container>
    </Box>
  );
};

const FeatureCard = ({ icon, title, description, color }) => {
  return (
    <MotionBox
      p={6}
      bg="white"
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      boxShadow="lg"
      whileHover={{ 
        y: -8,
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)'
      }}
      transition={{ duration: 0.3 }}
    >
      <HStack align="start" spacing={4}>
        <Flex
          w={12}
          h={12}
          bg={`${color}.100`}
          borderRadius="lg"
          align="center"
          justify="center"
        >
          <Icon as={icon} w={6} h={6} color={`${color}.500`} />
        </Flex>
        
        <VStack align="start" spacing={2}>
          <Text fontWeight="bold" fontSize="lg">{title}</Text>
          <Text color="gray.600" fontSize="sm">{description}</Text>
        </VStack>
      </HStack>
    </MotionBox>
  );
};